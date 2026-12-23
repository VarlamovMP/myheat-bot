package com.myheat.bot;

import com.myheat.bot.config.BotConfig;
import com.myheat.bot.service.MyHeatService;
import com.myheat.bot.service.TemperatureMonitorService;
import org.telegram.telegrambots.bots.DefaultBotOptions;
import org.telegram.telegrambots.bots.TelegramLongPollingBot;
import org.telegram.telegrambots.meta.api.methods.send.SendMessage;
import org.telegram.telegrambots.meta.api.objects.Update;
import org.telegram.telegrambots.meta.exceptions.TelegramApiException;


/**
 * Основной класс Telegram бота для мониторинга температуры MyHeat
 */
public class MyHeatBot extends TelegramLongPollingBot {
    
    private final BotConfig config;
    private final MyHeatService myHeatService;
    private final TemperatureMonitorService monitorService;
    
    public MyHeatBot() {
        this(new BotConfig());
    }

    public MyHeatBot(BotConfig config) {
        super(createBotOptions(config), config.getBotToken());
        this.config = config;
        
        // Проверяем конфигурацию
        if (config.getBotToken() == null || config.getBotToken().equals("YOUR_TELEGRAM_BOT_TOKEN")) {
            throw new RuntimeException("Токен Telegram бота не настроен. Проверьте файл config.properties");
        }
        
        this.myHeatService = new MyHeatService(config);
        this.monitorService = new TemperatureMonitorService(this, myHeatService);
        
        // Запускаем мониторинг температуры каждый час
        monitorService.startMonitoring();
    }

    private static DefaultBotOptions createBotOptions(BotConfig config) {
        DefaultBotOptions options = new DefaultBotOptions();
        String type = config.getProxyType();
        if (type == null || type.isEmpty() || type.equalsIgnoreCase("none")) {
            System.out.println("Telegram proxy: отключён");
            return options;
        }

        String host = config.getProxyHost();
        int port = config.getProxyPort();
        options.setProxyHost(host);
        options.setProxyPort(port);

        if ("socks".equalsIgnoreCase(type) || "socks5".equalsIgnoreCase(type)) {
            options.setProxyType(DefaultBotOptions.ProxyType.SOCKS5);
            System.out.println("Telegram proxy: SOCKS5 " + host + ":" + port);
        } else {
            options.setProxyType(DefaultBotOptions.ProxyType.HTTP);
            System.out.println("Telegram proxy: HTTP " + host + ":" + port);
        }
        return options;
    }
    
    @Override
    public String getBotUsername() {
        return config.getBotUsername();
    }
    
    @Override
    public String getBotToken() {
        return config.getBotToken();
    }
    
    @Override
    public void onUpdateReceived(Update update) {
        if (update.hasMessage() && update.getMessage().hasText()) {
            String messageText = update.getMessage().getText().trim();
            // Telegram может прислать /full@BotName
            String command = messageText.split("\\s+")[0].toLowerCase();
            int at = command.indexOf('@');
            if (at > 0) {
                command = command.substring(0, at);
            }
            long chatId = update.getMessage().getChatId();
            
            switch (command) {
                case "/start":
                    sendMessage(chatId, "Привет! Я бот для мониторинга температуры MyHeat.\n" +
                            "Каждый час я буду отправлять вам информацию о температуре с датчика.");
                    monitorService.subscribeUser(chatId);
                    break;
                    
                case "/temperature":
                case "/temp":
                    sendCurrentTemperature(chatId);
                    break;

                case "/full":
                    sendFullStatus(chatId);
                    break;
                    
                case "/stop":
                    monitorService.unsubscribeUser(chatId);
                    sendMessage(chatId, "Вы отписались от уведомлений о температуре.");
                    break;
                    
                case "/status":
                    int subscribers = monitorService.getSubscribersCount();
                    sendMessage(chatId, "📊 Статус бота:\n" +
                            "• Подписчиков: " + subscribers + "\n" +
                            "• API MyHeat: " + (isApiAvailable() ? "✅ Доступен" : "❌ Недоступен (симуляция)") + "\n" +
                            "• Режим: " + (isApiAvailable() ? "Реальный API" : "Симуляция"));
                    break;
                    
                case "/help":
                    sendMessage(chatId, "Доступные команды:\n" +
                            "/start - начать работу с ботом\n" +
                            "/temperature или /temp - уличная температура\n" +
                            "/full - полная сводка (улица, отопление, ГВС, котёл)\n" +
                            "/status - статус бота и API\n" +
                            "/stop - отписаться от уведомлений\n" +
                            "/help - показать это сообщение");
                    break;
                    
                default:
                    sendMessage(chatId, "Неизвестная команда. Используйте /help для списка команд.");
                    break;
            }
        }
    }
    
    private void sendCurrentTemperature(long chatId) {
        try {
            double temperature = myHeatService.getCurrentTemperature();
            boolean isSimulation = !isApiAvailable();
            String message = String.format("🌡️ Текущая температура: %.1f°C%s", 
                    temperature, 
                    isSimulation ? "\n⚠️ (режим симуляции)" : "");
            sendMessage(chatId, message);
        } catch (Exception e) {
            sendMessage(chatId, "❌ Ошибка при получении температуры: " + e.getMessage());
        }
    }

    private void sendFullStatus(long chatId) {
        try {
            sendMessage(chatId, myHeatService.getFullStatusReport());
        } catch (Exception e) {
            sendMessage(chatId, "❌ Ошибка при получении сводки: " + e.getMessage());
        }
    }
    
    
    public void sendTemperatureToUser(long chatId, double temperature) {
        boolean isSimulation = !isApiAvailable();
        String message = String.format("🌡️ Температура: %.1f°C%s", 
                temperature, 
                isSimulation ? "\n⚠️ (режим симуляции)" : "");
        sendMessage(chatId, message);
    }
    
    public void sendMessage(long chatId, String text) {
        SendMessage message = new SendMessage();
        message.setChatId(String.valueOf(chatId));
        message.setText(text);
        
        try {
            execute(message);
        } catch (TelegramApiException e) {
            System.err.println("Ошибка при отправке сообщения: " + e.getMessage());
        }
    }
    
    /**
     * Проверяет доступность API MyHeat
     * @return true если API доступен, false если используется симуляция
     */
    private boolean isApiAvailable() {
        return myHeatService.isApiAvailable();
    }
}
