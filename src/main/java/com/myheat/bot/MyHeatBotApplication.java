package com.myheat.bot;

import com.myheat.bot.config.BotConfig;
import org.telegram.telegrambots.meta.TelegramBotsApi;
import org.telegram.telegrambots.meta.exceptions.TelegramApiException;
import org.telegram.telegrambots.updatesreceivers.DefaultBotSession;

/**
 * Главный класс приложения для запуска Telegram бота
 */
public class MyHeatBotApplication {
    
    public static void main(String[] args) {
        try {
            BotConfig config = new BotConfig();
            TelegramBotsApi botsApi = new TelegramBotsApi(DefaultBotSession.class);
            botsApi.registerBot(new MyHeatBot(config));
            System.out.println("MyHeat Telegram Bot запущен успешно!");
        } catch (TelegramApiException e) {
            System.err.println("Ошибка при запуске бота: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
