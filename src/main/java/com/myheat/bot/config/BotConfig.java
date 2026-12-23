package com.myheat.bot.config;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

/**
 * Класс для загрузки конфигурации бота
 */
public class BotConfig {
    
    private final Properties properties;
    
    public BotConfig() {
        this.properties = new Properties();
        loadConfig();
    }
    
    private void loadConfig() {
        try (InputStream input = getClass().getClassLoader().getResourceAsStream("config.properties")) {
            if (input == null) {
                throw new RuntimeException("Файл config.properties не найден!");
            }
            properties.load(input);
        } catch (IOException e) {
            throw new RuntimeException("Ошибка при загрузке конфигурации: " + e.getMessage(), e);
        }
    }
    
    public String getBotToken() {
        return properties.getProperty("bot.token");
    }
    
    public String getBotUsername() {
        return properties.getProperty("bot.username");
    }
    
    public String getMyHeatApiKey() {
        return properties.getProperty("myheat.api.key");
    }
    
    public String getMyHeatApiUrl() {
        return properties.getProperty("myheat.api.url", "https://my.myheat.net/api");
    }
    
    public String getMyHeatUsername() {
        return properties.getProperty("myheat.username");
    }
    
    public String getMyHeatPassword() {
        return properties.getProperty("myheat.password");
    }
    
    public String getMyHeatWebUrl() {
        return properties.getProperty("myheat.web.url", "https://my.myheat.net");
    }
    
    public String getMyHeatDeviceId() {
        return properties.getProperty("myheat.device.id", "");
    }

    /** Тип прокси для Telegram: http, socks или пусто (без прокси) */
    public String getProxyType() {
        return properties.getProperty("proxy.type", "").trim();
    }

    public String getProxyHost() {
        return properties.getProperty("proxy.host", "127.0.0.1").trim();
    }

    public int getProxyPort() {
        try {
            return Integer.parseInt(properties.getProperty("proxy.port", "10809").trim());
        } catch (NumberFormatException e) {
            return 10809;
        }
    }
}
