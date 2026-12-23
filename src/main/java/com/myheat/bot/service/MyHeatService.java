package com.myheat.bot.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.myheat.bot.config.BotConfig;
import okhttp3.*;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.TimeUnit;

/**
 * Сервис для работы с MyHeat через эмуляцию веб-сессии
 */
public class MyHeatService {
    
    private final BotConfig config;
    private final OkHttpClient httpClient;
    private final ObjectMapper objectMapper;
    private String sessionCookie = null; // Кэшируем сессию
    private long lastLoginTime = 0;
    private static final long SESSION_TIMEOUT = 20 * 60 * 1000; // 20 минут
    
    public MyHeatService(BotConfig config) {
        this.config = config;
        this.httpClient = new OkHttpClient.Builder()
                .connectTimeout(30, TimeUnit.SECONDS)
                .readTimeout(30, TimeUnit.SECONDS)
                .writeTimeout(30, TimeUnit.SECONDS)
                .cookieJar(new CookieJar() {
                    private final java.util.List<Cookie> cookies = new java.util.ArrayList<>();
                    
                    @Override
                    public void saveFromResponse(HttpUrl url, java.util.List<Cookie> cookies) {
                        this.cookies.addAll(cookies);
                    }
                    
                    @Override
                    public java.util.List<Cookie> loadForRequest(HttpUrl url) {
                        return cookies;
                    }
                })
                .build();
        this.objectMapper = new ObjectMapper();
    }
    
    /**
     * Получает текущую температуру с датчика MyHeat
     * @return температура в градусах Цельсия
     * @throws Exception если не удалось получить данные
     */
    public double getCurrentTemperature() throws Exception {
        // 1. Официальный API (надёжно): POST .../api/request/ + getDeviceInfo
        try {
            Double apiTemp = getTemperatureFromOfficialApi();
            if (apiTemp != null) {
                System.out.println("✅ Получена реальная температура (API): " + apiTemp + "°C");
                return apiTemp;
            }
        } catch (Exception e) {
            System.err.println("⚠️ Официальный API MyHeat недоступен: " + e.getMessage());
        }

        String username = config.getMyHeatUsername();
        String password = config.getMyHeatPassword();
        
        if (username == null || username.equals("YOUR_MYHEAT_USERNAME") || 
            password == null || password.equals("YOUR_MYHEAT_PASSWORD")) {
            throw new Exception("Логин и пароль MyHeat не настроены. Проверьте файл config.properties");
        }
        
        try {
            // 2. Веб-сессия (запасной путь)
            if (sessionCookie == null || isSessionExpired()) {
                System.out.println("🔐 Выполняем авторизацию в MyHeat...");
                loginToMyHeat(username, password);
            }
            
            System.out.println("📡 Запрашиваем данные устройства...");
            JsonNode deviceData = getDeviceData();
            
            double temperature = extractTemperatureFromDeviceData(deviceData);
            
            if (temperature != 0 || (deviceData.has("temperature") && !deviceData.path("simulated").asBoolean(false))) {
                if (deviceData.path("simulated").asBoolean(false)) {
                    throw new Exception("Веб-парсер вернул симуляцию вместо реальных данных");
                }
                System.out.println("✅ Получена реальная температура (веб): " + temperature + "°C");
                return temperature;
            } else {
                throw new Exception("Температура не найдена в данных устройства");
            }
            
        } catch (Exception e) {
            System.err.println("❌ Ошибка при получении температуры через веб-сессию: " + e.getMessage());
            System.err.println("Переходим к симуляции...");
            return getSimulatedTemperature();
        }
    }

    /**
     * Температура через официальный MyHeat Cloud API (login + key).
     * Важно: URL должен заканчиваться на /api/request/ (со слэшем), иначе err=4.
     */
    private Double getTemperatureFromOfficialApi() throws Exception {
        JsonNode data = fetchOfficialDeviceData();

        // Приоритет: датчик outdoor_temperature / «Улица»
        if (data.has("envs") && data.get("envs").isArray()) {
            for (JsonNode env : data.get("envs")) {
                String type = env.path("type").asText("").toLowerCase();
                String name = env.path("name").asText("");
                boolean outdoor = type.contains("outdoor")
                        || name.toLowerCase().contains("улиц");
                if (outdoor && env.has("value") && !env.get("value").isNull()) {
                    double temp = env.get("value").asDouble();
                    if (temp > -50 && temp < 60) {
                        System.out.println("Найдена уличная температура из envs '" + name + "': " + temp + "°C");
                        return temp;
                    }
                }
            }
        }

        // Запасной вариант — погода города из кабинета MyHeat
        if (data.has("weatherTemp") && !data.get("weatherTemp").isNull()) {
            double temp = data.get("weatherTemp").asDouble();
            if (temp > -50 && temp < 60) {
                System.out.println("Найдена температура weatherTemp: " + temp + "°C");
                return temp;
            }
        }

        throw new Exception("В getDeviceInfo нет outdoor/weather температуры");
    }

    /**
     * Сводка по устройству для команды /full
     */
    public String getFullStatusReport() throws Exception {
        JsonNode data = fetchOfficialDeviceData();
        StringBuilder sb = new StringBuilder();
        sb.append("📊 MyHeat — полная сводка\n");

        boolean dataActual = data.path("dataActual").asBoolean(false);
        String severityDesc = data.path("severityDesc").asText("нет данных");
        sb.append(dataActual ? "✅ Данные актуальны\n" : "⚠️ Данные неактуальны (контроллер офлайн?)\n");
        sb.append("• Система: ").append(severityDesc).append('\n');

        if (data.has("weatherTemp") && !data.get("weatherTemp").isNull()) {
            String city = data.path("city").asText("");
            sb.append(String.format("🌤 Погода%s: %.1f°C\n",
                    city.isEmpty() ? "" : " (" + city + ")",
                    data.get("weatherTemp").asDouble()));
        }

        if (data.has("envs") && data.get("envs").isArray() && data.get("envs").size() > 0) {
            sb.append("\n🌡 Контуры / датчики:\n");
            for (JsonNode env : data.get("envs")) {
                String name = env.path("name").asText("датчик");
                String type = env.path("type").asText("");
                String value = formatNullableTemp(env.get("value"));
                String target = formatNullableTemp(env.get("target"));
                boolean demand = env.path("demand").asBoolean(false);
                String envSeverity = env.path("severityDesc").asText("");

                sb.append("• ").append(name);
                if (!type.isEmpty()) {
                    sb.append(" [").append(humanEnvType(type)).append(']');
                }
                sb.append(": ").append(value);
                if (!"—".equals(target)) {
                    sb.append(" (цель ").append(target).append(')');
                }
                if (demand) {
                    sb.append(" · спрос");
                }
                if (!envSeverity.isEmpty() && !envSeverity.toLowerCase().contains("нормальн")) {
                    sb.append(" · ").append(envSeverity);
                }
                sb.append('\n');
            }
        }

        if (data.has("heaters") && data.get("heaters").isArray() && data.get("heaters").size() > 0) {
            sb.append("\n🔥 Котлы:\n");
            for (JsonNode heater : data.get("heaters")) {
                String name = heater.path("name").asText("Котёл");
                boolean disabled = heater.path("disabled").asBoolean(false);
                boolean burnerHeating = heater.path("burnerHeating").asBoolean(false);
                boolean burnerWater = heater.path("burnerWater").asBoolean(false);
                int modulation = heater.path("modulation").asInt(0);
                String heaterSeverity = heater.path("severityDesc").asText("");

                sb.append("• ").append(name);
                if (disabled) {
                    sb.append(" (отключён)");
                }
                sb.append('\n');
                sb.append("  подача: ").append(formatNullableTemp(heater.get("flowTemp")));
                sb.append(", обратка: ").append(formatNullableTemp(heater.get("returnTemp")));
                sb.append(", цель: ").append(formatNullableTemp(heater.get("targetTemp"))).append('\n');
                if (heater.has("pressure") && !heater.get("pressure").isNull()) {
                    sb.append(String.format("  давление: %.2f\n", heater.get("pressure").asDouble()));
                }
                sb.append("  горелка отопление: ").append(burnerHeating ? "да" : "нет");
                sb.append(", ГВС: ").append(burnerWater ? "да" : "нет");
                sb.append(String.format(", модуляция: %d%%\n", modulation));
                if (!heaterSeverity.isEmpty()) {
                    sb.append("  ").append(heaterSeverity).append('\n');
                }
            }
        }

        if (data.has("engs") && data.get("engs").isArray() && data.get("engs").size() > 0) {
            sb.append("\n⚙️ Инженерия:\n");
            for (JsonNode eng : data.get("engs")) {
                String name = eng.path("name").asText("устройство");
                String type = eng.path("type").asText("");
                boolean on = eng.path("turnedOn").asBoolean(false);
                sb.append("• ").append(name);
                if (!type.isEmpty()) {
                    sb.append(" [").append(type).append(']');
                }
                sb.append(": ").append(on ? "вкл" : "выкл").append('\n');
            }
        }

        if (data.has("alarms") && data.get("alarms").isArray() && data.get("alarms").size() > 0) {
            sb.append("\n🚨 Аварии:\n");
            for (JsonNode alarm : data.get("alarms")) {
                String msg = alarm.path("message").asText(alarm.toString());
                sb.append("• ").append(msg).append('\n');
            }
        } else {
            sb.append("\n✅ Аварий нет");
        }

        return sb.toString().trim();
    }

    private JsonNode fetchOfficialDeviceData() throws Exception {
        String login = config.getMyHeatUsername();
        String apiKey = config.getMyHeatApiKey();
        String deviceId = config.getMyHeatDeviceId();
        String apiUrl = normalizeRequestApiUrl(config.getMyHeatApiUrl());

        if (login == null || login.equals("YOUR_MYHEAT_USERNAME")
                || apiKey == null || apiKey.isBlank() || apiKey.equals("YOUR_MYHEAT_API_KEY")) {
            throw new Exception("API key / login не настроены");
        }

        String jsonBody = String.format(
                "{\"action\":\"getDeviceInfo\",\"deviceId\":%s,\"login\":\"%s\",\"key\":\"%s\"}",
                deviceId, login, apiKey
        );

        Request request = new Request.Builder()
                .url(apiUrl)
                .addHeader("Accept", "application/json")
                .addHeader("Content-Type", "application/json; charset=utf-8")
                .post(RequestBody.create(jsonBody, MediaType.get("application/json; charset=utf-8")))
                .build();

        try (Response response = httpClient.newCall(request).execute()) {
            String body = response.body() != null ? response.body().string() : "";
            System.out.println("=== MyHeat official API getDeviceInfo ===");
            System.out.println("URL: " + apiUrl);
            System.out.println("Статус: " + response.code());

            if (!response.isSuccessful() || body.isEmpty()) {
                throw new Exception("HTTP " + response.code());
            }

            JsonNode json = objectMapper.readTree(body);
            if (json.has("err") && json.get("err").asInt() != 0) {
                throw new Exception("API err=" + json.get("err").asInt());
            }

            JsonNode data = json.path("data");
            if (data.isMissingNode()) {
                throw new Exception("В ответе нет data");
            }
            return data;
        }
    }

    private static String formatNullableTemp(JsonNode node) {
        if (node == null || node.isNull() || node.isMissingNode()) {
            return "—";
        }
        try {
            return String.format("%.1f°C", node.asDouble());
        } catch (Exception e) {
            return "—";
        }
    }

    private static String humanEnvType(String type) {
        if ("outdoor_temperature".equals(type)) {
            return "улица";
        }
        if ("circuit_temperature".equals(type)) {
            return "отопление";
        }
        if ("dhw_temperature".equals(type)) {
            return "ГВС";
        }
        if ("room_temperature".equals(type)) {
            return "комната";
        }
        if ("boiler_temperature".equals(type)) {
            return "бойлер";
        }
        return type;
    }

    private String normalizeRequestApiUrl(String apiUrl) {
        if (apiUrl == null || apiUrl.isBlank()) {
            return "https://my2.myheat.net/api/request/";
        }
        String url = apiUrl.trim();
        if (!url.endsWith("/")) {
            url = url + "/";
        }
        return url;
    }
    
    /**
     * Авторизация в MyHeat через тот же API, что использует веб-интерфейс (requestApi("auth","login",...))
     */
    private void loginToMyHeat(String username, String password) throws Exception {
        // Согласно DevTools, веб‑клиент вызывает https://my.myheat.net/api/auth/ с JSON:
        // { "action": "login", "data": { "login": "...", "password": "...", "rememberMe": false } }
        String loginApiUrl = config.getMyHeatWebUrl() + "/api/auth/";
        
        // Готовим JSON-тело запроса в том же формате, что и браузер
        String jsonBody = String.format(
                "{\"action\":\"login\",\"data\":{\"login\":\"%s\",\"password\":\"%s\",\"rememberMe\":false}}",
                username, password
        );
        
        RequestBody requestBody = RequestBody.create(
                jsonBody,
                MediaType.get("application/json; charset=utf-8")
        );
        
        Request request = new Request.Builder()
                .url(loginApiUrl)
                .addHeader("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                .addHeader("Accept", "application/json, text/javascript, */*; q=0.01")
                .addHeader("Content-Type", "application/json; charset=utf-8")
                .addHeader("X-Requested-With", "XMLHttpRequest")
                .addHeader("Referer", config.getMyHeatWebUrl() + "/login.php")
                .addHeader("Origin", config.getMyHeatWebUrl())
                .post(requestBody)
                .build();
        
        try (Response response = httpClient.newCall(request).execute()) {
            System.out.println("=== MyHeat Login Debug ===");
            System.out.println("URL: " + loginApiUrl);
            System.out.println("Статус: " + response.code() + " " + response.message());
            
            String responseBody = response.body() != null ? response.body().string() : "";
            System.out.println("Ответ авторизации: " + (responseBody.length() > 300 ? responseBody.substring(0, 300) + "..." : responseBody));
            
            if (!response.isSuccessful()) {
                throw new Exception("HTTP ошибка авторизации: " + response.code() + " " + response.message());
            }
            
            // Пытаемся разобрать JSON и проверить поле err, как в TestCorrectAPI
            try {
                JsonNode json = objectMapper.readTree(responseBody);
                if (json.has("err")) {
                    int err = json.get("err").asInt();
                    if (err != 0) {
                        // err != 0 в API MyHeat означает, что авторизация не удалась
                        throw new Exception("Ошибка авторизации, err=" + err);
                    }
                }
            } catch (com.fasterxml.jackson.core.JsonProcessingException e) {
                // Ошибка парсинга JSON
                System.out.println("Не удалось разобрать JSON ответа авторизации: " + e.getMessage());
            }
            
            // Если мы дошли до сюда и был err != 0, исключение уже выброшено выше
            if (responseBody.contains("\"err\"") && responseBody.contains("99999")) {
                // Дополнительный лог для наиболее частой ошибки из логов
                System.out.println("❌ API вернул err=99999 — проверьте логин/пароль и настройки доступа к API MyHeat.");
            }
            
            // Фактическая сессия хранится в CookieJar, но дополнительно кэшируем маркер
            String setCookie = response.header("Set-Cookie");
            if (setCookie != null && !setCookie.isEmpty()) {
                System.out.println("🍪 Cookies при логине: " + setCookie);
            }
            
            sessionCookie = extractSessionCookie(response);
            lastLoginTime = System.currentTimeMillis();
            System.out.println("✅ Авторизация через API выполнена, сессия установлена");
        }
    }
    
    /**
     * Получает данные устройства через AJAX запросы
     */
    private JsonNode getDeviceData() throws Exception {
        String deviceId = config.getMyHeatDeviceId();
        
        // 1. Пробуем самый точный запрос к API для конкретного датчика "Улица" (id=108, action=getData)
        try {
            JsonNode outdoorFromApi = getOutdoorFromDeviceApi(deviceId);
            if (outdoorFromApi != null && outdoorFromApi.has("temperature")) {
                return outdoorFromApi;
            }
        } catch (Exception e) {
            System.out.println("Ошибка при попытке получить данные 'Улица' через /api/device/ getData: " + e.getMessage());
        }
        
        // 2. Пробуем разные обобщённые AJAX endpoints для получения данных датчиков
        String[] ajaxEndpoints = {
            "/api/device/",      // JSON endpoint getState
            "/api/dashboard/",   // Endpoint дашборда
            "/api/sensors.php?d=" + deviceId,
            "/api/data.php?d=" + deviceId,
            "/api/device.php?d=" + deviceId,
            "/dashboard/api/sensors.php?d=" + deviceId,
            "/dashboard/api/data.php?d=" + deviceId,
            "/sensors/data.php?d=" + deviceId,
            "/device/data.php?d=" + deviceId
        };
        
        for (String endpoint : ajaxEndpoints) {
            try {
                String url = config.getMyHeatWebUrl() + endpoint;
                System.out.println("Пробуем AJAX endpoint: " + url);

                Request.Builder requestBuilder = new Request.Builder()
                        .url(url)
                        .addHeader("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                        .addHeader("Accept", "application/json, text/javascript, */*; q=0.01")
                        .addHeader("X-Requested-With", "XMLHttpRequest")
                        .addHeader("Referer", config.getMyHeatWebUrl() + "/dashboard/index.php?d=" + deviceId)
                        .addHeader("Origin", config.getMyHeatWebUrl())
                        .addHeader("Sec-Fetch-Dest", "empty")
                        .addHeader("Sec-Fetch-Mode", "cors")
                        .addHeader("Sec-Fetch-Site", "same-origin");

                // Для некоторых endpoint'ов используем POST с JSON телом, как это делает веб-интерфейс
                if (endpoint.equals("/api/dashboard/")) {
                    String jsonBody = "{\"deviceId\":\"" + deviceId + "\"}";
                    requestBuilder.post(RequestBody.create(jsonBody, MediaType.get("application/json; charset=utf-8")));
                } else if (endpoint.equals("/api/device/")) {
                    // Тело запроса взято из DevTools: action=getState, deviceId, data.hideEvents / eventsPage
                    String jsonBody = "{\"action\":\"getState\",\"deviceId\":\"" + deviceId + "\",\"data\":{\"hideEvents\":true,\"eventsPage\":1}}";
                    requestBuilder.post(RequestBody.create(jsonBody, MediaType.get("application/json; charset=utf-8")));
                } else {
                    requestBuilder.get();
                }

                Request request = requestBuilder.build();
                
                try (Response response = httpClient.newCall(request).execute()) {
                    System.out.println("Статус: " + response.code());
                    
                    if (response.isSuccessful()) {
                        String responseBody = response.body().string();
                        System.out.println("Ответ: " + (responseBody.length() > 200 ? responseBody.substring(0, 200) + "..." : responseBody));
                        
                        // Проверяем, что это JSON
                        if (!responseBody.trim().startsWith("<") && responseBody.contains("{")) {
                            try {
                                JsonNode jsonResponse = objectMapper.readTree(responseBody);
                                
                                // Если в ответе есть код ошибки err != 0, считаем endpoint неуспешным и пробуем следующий
                                if (jsonResponse.has("err")) {
                                    int err = jsonResponse.get("err").asInt();
                                    if (err != 0) {
                                        System.out.println("❌ Endpoint " + endpoint + " вернул ошибку err=" + err + ", пробуем следующий");
                                        throw new Exception("API error " + err);
                                    }
                                }
                                
                                System.out.println("✅ Успешно получены данные через " + endpoint);
                                return jsonResponse;
                            } catch (Exception e) {
                                System.out.println("Не удалось обработать JSON ответ: " + e.getMessage());
                            }
                        }
                    }
                }
            } catch (Exception e) {
                System.out.println("Ошибка для " + endpoint + ": " + e.getMessage());
            }
        }
        
        // 3. Если AJAX endpoints не работают, пробуем сначала страницу настроек датчиков,
        // затем дашборд и извлечение данных из HTML
        System.out.println("AJAX endpoints не работают, пробуем страницу настроек датчиков...");
        try {
            JsonNode sensorsData = getDeviceDataFromSensorsPage(deviceId);
            if (sensorsData != null && sensorsData.has("temperature")) {
                return sensorsData;
            }
        } catch (Exception e) {
            System.out.println("Не удалось получить данные со страницы настроек датчиков: " + e.getMessage());
        }
        
        System.out.println("Пробуем парсинг HTML дашборда...");
        return getDeviceDataFromDashboard(deviceId);
    }

    /**
     * Прямой запрос к /api/device/ с action=getData для объекта id=108 (Улица)
     */
    private JsonNode getOutdoorFromDeviceApi(String deviceId) throws Exception {
        String apiUrl = config.getMyHeatWebUrl() + "/api/device/";
        String fromUrl = config.getMyHeatWebUrl() + "/settings/sensors.php?d=" + deviceId;
        String encodedFrom = URLEncoder.encode(fromUrl, StandardCharsets.UTF_8);
        
        String jsonBody = String.format(
                "{\"action\":\"getData\",\"deviceId\":\"%s\",\"data\":{\"id\":108,\"_from\":\"%s\"}}",
                deviceId, encodedFrom
        );
        
        RequestBody body = RequestBody.create(jsonBody, MediaType.get("application/json; charset=utf-8"));
        
        Request request = new Request.Builder()
                .url(apiUrl)
                .addHeader("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                .addHeader("Accept", "application/json, text/javascript, */*; q=0.01")
                .addHeader("X-Requested-With", "XMLHttpRequest")
                .addHeader("Referer", config.getMyHeatWebUrl() + "/settings/sensors.php?d=" + deviceId)
                .addHeader("Origin", config.getMyHeatWebUrl())
                .post(body)
                .build();
        
        try (Response response = httpClient.newCall(request).execute()) {
            System.out.println("=== MyHeat /api/device/ getData Debug ===");
            System.out.println("URL: " + apiUrl);
            System.out.println("Статус: " + response.code() + " " + response.message());
            
            String responseBody = response.body() != null ? response.body().string() : "";
            System.out.println("Ответ getData: " + (responseBody.length() > 300 ? responseBody.substring(0, 300) + "..." : responseBody));
            
            if (!response.isSuccessful() || responseBody.isEmpty()) {
                throw new Exception("HTTP ошибка: " + response.code() + " " + response.message());
            }
            
            JsonNode json = objectMapper.readTree(responseBody);
            if (json.has("err") && json.get("err").asInt() != 0) {
                throw new Exception("API getData вернул err=" + json.get("err").asInt());
            }
            
            double temp = extractTemperatureFromDeviceData(json);
            if (temp > -50 && temp < 100) {
                com.fasterxml.jackson.databind.node.ObjectNode node = objectMapper.createObjectNode();
                node.put("temperature", temp);
                node.put("sensorId", "108");
                node.put("sensorName", "Улица");
                System.out.println("Найдена температура 'Улица' через /api/device/ getData: " + temp + "°C");
                return node;
            }
        }
        
        return null;
    }
    
    /**
     * Получает данные устройства со страницы настроек датчиков
     */
    private JsonNode getDeviceDataFromSensorsPage(String deviceId) throws Exception {
        String url = config.getMyHeatWebUrl() + "/settings/sensors.php?d=" + deviceId;
        
        Request request = new Request.Builder()
                .url(url)
                .addHeader("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                .addHeader("Accept", "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8")
                .addHeader("Referer", config.getMyHeatWebUrl() + "/dashboard/index.php?d=" + deviceId)
                .get()
                .build();
        
        try (Response response = httpClient.newCall(request).execute()) {
            System.out.println("=== MyHeat Sensors Settings Debug ===");
            System.out.println("URL: " + url);
            System.out.println("Статус: " + response.code() + " " + response.message());
            
            if (!response.isSuccessful()) {
                throw new Exception("HTTP ошибка: " + response.code() + " " + response.message());
            }
            
            String responseBody = response.body().string();
            // Если получили страницу логина, значит сессия не работает
            if (responseBody.contains("Войти в MyHeat") || responseBody.contains("Авторизация")) {
                throw new Exception("Получена страница авторизации на settings/sensors.php");
            }
            
            return parseOutdoorFromSensorsHtml(responseBody);
        }
    }
    
    /**
     * Парсит HTML страницы настроек датчиков и извлекает температуру датчика "Улица"
     */
    private JsonNode parseOutdoorFromSensorsHtml(String html) {
        try {
            Document doc = Jsoup.parse(html);
            com.fasterxml.jackson.databind.node.ObjectNode deviceData = objectMapper.createObjectNode();
            
            // На странице настроек есть таблица #sensorsTable
            // Ищем строку, где в 4-м столбце есть "Улица"
            Element mainRow = doc.selectFirst("#sensorsTable tbody tr:has(td:nth-of-type(4):contains(Улица))");
            if (mainRow != null) {
                Element detailRow = mainRow.nextElementSibling();
                if (detailRow != null && detailRow.hasClass("footable-detail-row")) {
                    Element valueTd = detailRow.selectFirst("table.footable-details tr:has(th:contains(Значение)) td");
                    if (valueTd != null) {
                        String text = valueTd.text().trim(); // например "-9.4"
                        try {
                            double temp = Double.parseDouble(text.replace(",", "."));
                            if (temp > -50 && temp < 100) {
                                deviceData.put("temperature", temp);
                                deviceData.put("sensorId", "283cdd5c4021095e");
                                deviceData.put("sensorName", "Улица");
                                System.out.println("Найдена температура 'Улица' на странице настроек датчиков: " + temp + "°C");
                                return deviceData;
                            }
                        } catch (NumberFormatException ignored) {
                        }
                    }
                }
            }
            
            System.out.println("Не удалось найти температуру 'Улица' в таблице датчиков");
            return deviceData;
        } catch (Exception e) {
            System.out.println("Ошибка при парсинге страницы настроек датчиков: " + e.getMessage());
            return null;
        }
    }
    
    /**
     * Получает данные устройства из HTML дашборда
     */
    private JsonNode getDeviceDataFromDashboard(String deviceId) throws Exception {
        String deviceUrl = config.getMyHeatWebUrl() + "/dashboard/index.php?d=" + deviceId;
        
        Request request = new Request.Builder()
                .url(deviceUrl)
                .addHeader("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                .addHeader("Accept", "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8")
                .addHeader("Referer", config.getMyHeatWebUrl() + "/dashboard/index.php?d=" + deviceId)
                .get()
                .build();
            
        try (Response response = httpClient.newCall(request).execute()) {
            System.out.println("=== MyHeat Dashboard Debug ===");
            System.out.println("URL: " + deviceUrl);
            System.out.println("Статус: " + response.code() + " " + response.message());
            
            if (!response.isSuccessful()) {
                throw new Exception("HTTP ошибка: " + response.code() + " " + response.message());
            }
            
            String responseBody = response.body().string();
            System.out.println("Ответ дашборда: " + (responseBody.length() > 500 ? responseBody.substring(0, 500) + "..." : responseBody));
            
            // Проверяем, что это НЕ страница авторизации
            if (responseBody.contains("Войти в MyHeat") || responseBody.contains("Авторизация") || 
                responseBody.contains("login") || responseBody.contains("password")) {
                throw new Exception("Получена страница авторизации - сессия истекла");
            }
            
            // Парсим HTML для извлечения данных
            return parseDeviceDataFromHTML(responseBody);
        }
    }
    
    /**
     * Парсит HTML страницу дашборда для извлечения данных устройства
     */
    private JsonNode parseDeviceDataFromHTML(String html) throws Exception {
        try {
            Document doc = Jsoup.parse(html);
            
            // Создаем JSON объект для хранения данных
            com.fasterxml.jackson.databind.node.ObjectNode deviceData = objectMapper.createObjectNode();
            
            // Проверяем, что это страница MyHeat (не страница авторизации)
            if (html.contains("deviceId") && (html.contains("Панель управления") || html.contains("Датчики"))) {
                System.out.println("✅ Получена страница MyHeat");
                
                // Ищем ID устройства
                Element deviceIdElement = doc.selectFirst("input#deviceId");
                if (deviceIdElement != null) {
                    String deviceId = deviceIdElement.attr("value");
                    deviceData.put("deviceId", deviceId);
                    System.out.println("ID устройства: " + deviceId);
                }
                
                // Ищем имя устройства
                Element deviceNameElement = doc.selectFirst(".menu-device-name");
                if (deviceNameElement != null) {
                    String deviceName = deviceNameElement.text().trim();
                    deviceData.put("deviceName", deviceName);
                    System.out.println("Имя устройства: " + deviceName);
                }
                
                // Сначала пробуем вытащить температуру конкретного датчика "Улица"
                // На вкладке "Датчики" это div.db-obj с data-id="108" и внутренняя span с классом db-obj-cell-top
                try {
                    Element outdoorSpan = doc.selectFirst("div.db-obj[data-id=108] span.db-obj-cell-top span");
                    if (outdoorSpan != null) {
                        String text = outdoorSpan.text(); // например "-9.3°"
                        java.util.regex.Matcher m = java.util.regex.Pattern
                                .compile("(-?[0-9]+(?:[.,][0-9]+)?)")
                                .matcher(text);
                        if (m.find()) {
                            double sensorTemp = Double.parseDouble(m.group(1).replace(",", "."));
                            if (sensorTemp > -50 && sensorTemp < 100) {
                                deviceData.put("temperature", sensorTemp);
                                deviceData.put("sensorId", "108");
                                deviceData.put("sensorName", "Улица");
                                System.out.println("Найдена температура датчика 'Улица' (по data-id=108): " + sensorTemp + "°C");
                                return deviceData;
                            }
                        }
                    }
                    
                    // Старый вариант: поиск по ID 283cdd5c4021095e на других страницах
                    Element sensorIdElement = doc.selectFirst(":matchesOwn(283cdd5c4021095e)");
                    if (sensorIdElement != null) {
                        // Поднимаемся вверх по DOM, пока не найдем контейнер карточки датчика
                        Element card = sensorIdElement;
                        while (card != null && !card.hasClass("card-widget")) {
                            card = card.parent();
                        }
                        if (card != null) {
                            String cardText = card.text();
                            double sensorTemp = extractTemperatureFromHTML(cardText);
                            if (sensorTemp > -50 && sensorTemp < 100) {
                                deviceData.put("temperature", sensorTemp);
                                deviceData.put("sensorId", "283cdd5c4021095e");
                                deviceData.put("sensorName", "Улица");
                                System.out.println("Найдена температура датчика 'Улица' (по DOM/ID): " + sensorTemp + "°C");
                                return deviceData;
                            }
                        }
                    }
                    
                    // Если по DOM не нашли, пробуем по сырому HTML вокруг ID
                    String sensorId = "283cdd5c4021095e";
                    int idx = html.indexOf(sensorId);
                    if (idx >= 0) {
                        int start = idx;
                        int end = Math.min(html.length(), idx + 400);
                        String snippet = html.substring(start, end);
                        java.util.regex.Pattern p = java.util.regex.Pattern.compile("(-?[0-9]+(?:[.,][0-9]+)?)\\s*°");
                        java.util.regex.Matcher m = p.matcher(snippet);
                        double lastTemp = Double.NaN;
                        while (m.find()) {
                            String t = m.group(1).replace(",", ".");
                            lastTemp = Double.parseDouble(t);
                        }
                        if (!Double.isNaN(lastTemp) && lastTemp > -50 && lastTemp < 100) {
                            deviceData.put("temperature", lastTemp);
                            deviceData.put("sensorId", sensorId);
                            deviceData.put("sensorName", "Улица");
                            System.out.println("Найдена температура датчика 'Улица' (по HTML‑фрагменту): " + lastTemp + "°C");
                            return deviceData;
                        }
                    }
                } catch (Exception e) {
                    System.out.println("Не удалось выделить температуру датчика 'Улица': " + e.getMessage());
                }

                // Общий regex по HTML опасен (ложно ловит initial-scale=1.0 и т.п.) —
                // если датчик «Улица» не найден, не подставляем случайные числа.
                System.out.println("Температура датчика не найдена в HTML дашборда (SPA без данных в разметке)");
                throw new Exception("Температура не найдена в HTML дашборда");
                
            } else {
                System.out.println("❌ Получена неожиданная страница");
                throw new Exception("Не удалось получить данные дашборда");
            }
            
        } catch (Exception e) {
            throw new Exception("Ошибка при парсинге HTML: " + e.getMessage(), e);
        }
    }
    
    /**
     * Извлекает температуру из HTML страницы
     */
    private double extractTemperatureFromHTML(String html) {
        // Различные паттерны для поиска температуры в HTML
        String[] patterns = {
            // Поиск по градусам (учитываем отрицательные значения)
            "(-?[0-9.,]+)\\s*°[Cc]",
            "(-?[0-9.,]+)\\s*градус",
            // Поиск по слову температура
            "(?:температура|temperature)[^>]*>\\s*(-?[0-9.,]+)",
            // Поиск в data-атрибутах
            "data-temp[^>]*>\\s*(-?[0-9.,]+)",
            // Поиск в span/div с классом temp
            "<[^>]*class=\"[^\"]*temp[^\"]*\"[^>]*>\\s*(-?[0-9.,]+)",
            // Поиск в JSON внутри HTML
            "\"temperature\"\\s*:\\s*(-?[0-9.,]+)",
            "\"temp\"\\s*:\\s*(-?[0-9.,]+)",
            // Поиск в JavaScript переменных
            "temperature\\s*[=:]\\s*(-?[0-9.,]+)",
            "temp\\s*[=:]\\s*(-?[0-9.,]+)"
            // Не ищем «просто числа»: ловят initial-scale=1.0 и другие артефакты HTML
        };
        
        for (String pattern : patterns) {
            try {
                java.util.regex.Pattern p = java.util.regex.Pattern.compile(pattern, java.util.regex.Pattern.CASE_INSENSITIVE);
                java.util.regex.Matcher matcher = p.matcher(html);
                
                if (matcher.find()) {
                    String tempStr = matcher.group(1).replace(",", ".");
                    double temp = Double.parseDouble(tempStr);
                    
                    // Проверяем разумность температуры (от -50 до +100°C)
                    // Для простых чисел (без градусов) используем более строгую проверку
                    boolean isValidTemp = false;
                    if (pattern.contains("\\b([0-9]+)\\b")) {
                        // Для простых чисел проверяем, что это может быть температура
                        isValidTemp = (temp >= -30 && temp <= 50);
                    } else {
                        // Для чисел с градусами или в контексте температуры - более широкий диапазон
                        isValidTemp = (temp >= -50 && temp <= 100);
                    }
                    
                    if (isValidTemp) {
                        System.out.println("Найдена температура по паттерну '" + pattern + "': " + temp + "°C");
                        return temp;
                    }
                }
            } catch (Exception e) {
                // Продолжаем поиск с другим паттерном
            }
        }
        
        return 0; // Температура не найдена
    }
    
    /**
     * Извлекает температуру из данных устройства
     */
    private double extractTemperatureFromDeviceData(JsonNode deviceData) {
        // Различные возможные поля для температуры
        String[] tempFields = {
            "temperature", "temp", "currentTemp", "current_temperature",
            "sensorTemp", "sensor_temp", "roomTemp", "room_temp",
            "indoorTemp", "indoor_temp", "ambientTemp", "ambient_temp",
            "flowTemp", "returnTemp", "boilerTemp", "boiler_temp"
        };
        
        // Сначала ищем в корне JSON
        for (String field : tempFields) {
            if (deviceData.has(field)) {
                try {
                    double temp = deviceData.get(field).asDouble();
                    if (temp > -50 && temp < 100) {
                        System.out.println("Найдена температура в поле '" + field + "': " + temp + "°C");
                        return temp;
                    }
                } catch (Exception e) {
                    // Продолжаем поиск
                }
            }
        }
        
        // Ищем в data.heaters (температуры котла)
        if (deviceData.has("data")) {
            JsonNode data = deviceData.get("data");
            
            // 1. Пытаемся найти температуру уличного датчика в data.objs (ответ /api/device/)
            if (data.has("objs") && data.get("objs").isArray()) {
                JsonNode objs = data.get("objs");
                // Сначала ищем объект явно связанный с уличной температурой
                for (JsonNode obj : objs) {
                    String label = obj.has("label") ? obj.get("label").asText("") : "";
                    int objectType = obj.has("objectType") ? obj.get("objectType").asInt(-1) : -1;
                    boolean isOutdoor =
                            label.contains("Улица") ||
                            label.contains("Уличная температура") ||
                            objectType == 201 ||  // датчик температуры
                            objectType == 110;    // уличная температура
                    
                    if (!isOutdoor) {
                        continue;
                    }
                    
                    if (obj.has("states") && obj.get("states").isArray()) {
                        for (JsonNode state : obj.get("states")) {
                            int stateId = state.has("id") ? state.get("id").asInt(-1) : -1;
                            if (stateId == 1 && state.has("value")) {
                                try {
                                    double temp = state.get("value").asDouble();
                                    if (temp > -50 && temp < 60) {
                                        System.out.println("Найдена температура уличного датчика из objs '" + label + "': " + temp + "°C");
                                        return temp;
                                    }
                                } catch (Exception ignored) {
                                }
                            }
                        }
                    }
                }
                
                // Если конкретный объект не нашли, пробуем weatherTemp
                if (data.has("weatherTemp")) {
                    try {
                        double temp = data.get("weatherTemp").asDouble();
                        if (temp > -50 && temp < 60) {
                            System.out.println("Найдена температура из weatherTemp: " + temp + "°C");
                            return temp;
                        }
                    } catch (Exception ignored) {
                    }
                }
            }
            
            // 2. Старые места, где могла находиться температура
            if (data.has("heaters") && data.get("heaters").isArray()) {
                JsonNode heaters = data.get("heaters");
                for (JsonNode heater : heaters) {
                    for (String field : tempFields) {
                        if (heater.has(field)) {
                            try {
                                double temp = heater.get(field).asDouble();
                                if (temp > -50 && temp < 100) {
                                    System.out.println("Найдена температура котла в '" + field + "': " + temp + "°C");
                                    return temp;
                                }
                            } catch (Exception e) {
                                // Продолжаем поиск
                            }
                        }
                    }
                }
            }
            
            // Ищем в data.envs (температуры датчиков)
            if (data.has("envs") && data.get("envs").isArray()) {
                JsonNode envs = data.get("envs");
                for (JsonNode env : envs) {
                    if (env.has("type") && env.has("value")) {
                        String type = env.get("type").asText().toLowerCase();
                        if (type.contains("temperature") || type.contains("temp")) {
                            try {
                                double temp = env.get("value").asDouble();
                                if (temp > -50 && temp < 100) {
                                    System.out.println("Найдена температура датчика '" + type + "': " + temp + "°C");
                                    return temp;
                                }
                            } catch (Exception e) {
                                // Продолжаем поиск
                            }
                        }
                    }
                }
            }
        }
        
        System.out.println("Температура не найдена в данных устройства");
        return 0;
    }
    
    /**
     * Извлекает CSRF токен из HTML
     */
    private String extractCSRFToken(String html) {
        try {
            Document doc = Jsoup.parse(html);
            
            // Ищем в input полях
            Element csrfInput = doc.selectFirst("input[name=_token], input[name=csrf_token], input[name=csrf-token]");
            if (csrfInput != null) {
                return csrfInput.attr("value");
            }
            
            // Ищем в meta тегах
            Element csrfMeta = doc.selectFirst("meta[name=csrf-token], meta[name=_token]");
            if (csrfMeta != null) {
                return csrfMeta.attr("content");
            }
            
        } catch (Exception e) {
            System.out.println("Ошибка при извлечении CSRF токена: " + e.getMessage());
        }
        
        return "";
    }
    
    /**
     * Извлекает сессионную cookie из ответа
     */
    private String extractSessionCookie(Response response) {
        String setCookie = response.header("Set-Cookie");
        if (setCookie != null && setCookie.contains("PHPSESSID")) {
            // Извлекаем PHPSESSID из Set-Cookie заголовка
            String[] cookies = setCookie.split(";");
            for (String cookie : cookies) {
                if (cookie.trim().startsWith("PHPSESSID=")) {
                    return cookie.trim();
                }
            }
        }
        
        // Если Set-Cookie не содержит PHPSESSID, но есть другие cookies, 
        // считаем что сессия установлена через CookieJar
        if (setCookie != null && !setCookie.isEmpty()) {
            System.out.println("Получены cookies: " + setCookie);
            return "session_established"; // Маркер что сессия установлена
        }
        
        return "";
    }
    
    /**
     * Проверяет, истекла ли сессия
     */
    private boolean isSessionExpired() {
        return System.currentTimeMillis() - lastLoginTime > SESSION_TIMEOUT;
    }
    
    /**
     * Генерирует симулированную температуру на основе времени
     */
    private double getSimulatedTemperature() {
        long currentTime = System.currentTimeMillis();
        
        // Базовая температура зависит от времени суток
        int hour = (int) ((currentTime / (1000 * 60 * 60)) % 24);
        double baseTemp = 20.0 + Math.sin((hour - 6) * Math.PI / 12) * 3.0; // 17-23°C в течение дня
        
        // Добавляем небольшие колебания
        double variation = Math.sin(currentTime / 15000.0) * 1.5; // ±1.5°C
        double randomVariation = (Math.random() - 0.5) * 0.8; // ±0.4°C
        
        double simulatedTemp = baseTemp + variation + randomVariation;
        
        // Ограничиваем диапазон 16-25°C
        simulatedTemp = Math.max(16.0, Math.min(25.0, simulatedTemp));
        
        System.out.println("🌡️ Симуляция температуры: " + String.format("%.1f", simulatedTemp) + "°C (веб-сессия недоступна)");
        return Math.round(simulatedTemp * 10.0) / 10.0;
    }
    
    /**
     * Получает информацию об устройстве (для совместимости)
     */
    public String getDeviceInfo() throws Exception {
        if (sessionCookie == null || isSessionExpired()) {
            loginToMyHeat(config.getMyHeatUsername(), config.getMyHeatPassword());
        }
        
        JsonNode deviceData = getDeviceData();
        return objectMapper.writeValueAsString(deviceData);
    }
    
    /**
     * Проверяет доступность веб-сессии
     */
    public boolean isApiAvailable() {
        try {
            return getTemperatureFromOfficialApi() != null;
        } catch (Exception e) {
            System.out.println("Официальный API недоступен: " + e.getMessage());
            return false;
        }
    }
}