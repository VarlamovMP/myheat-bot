package com.myheat.bot.service;

import com.myheat.bot.MyHeatBot;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

/**
 * Сервис для мониторинга температуры
 */
public class TemperatureMonitorService {
    
    private final MyHeatBot bot;
    private final MyHeatService myHeatService;
    private final List<Long> subscribedUsers;
    private final ScheduledExecutorService scheduler;
    
    public TemperatureMonitorService(MyHeatBot bot, MyHeatService myHeatService) {
        this.bot = bot;
        this.myHeatService = myHeatService;
        this.subscribedUsers = new ArrayList<>();
        this.scheduler = Executors.newScheduledThreadPool(1);
    }
    
    /**
     * Добавляет пользователя в список подписчиков
     * @param chatId ID чата пользователя
     */
    public void subscribeUser(long chatId) {
        if (!subscribedUsers.contains(chatId)) {
            subscribedUsers.add(chatId);
            System.out.println("Пользователь " + chatId + " подписался на уведомления о температуре");
        }
    }
    
    /**
     * Удаляет пользователя из списка подписчиков
     * @param chatId ID чата пользователя
     */
    public void unsubscribeUser(long chatId) {
        subscribedUsers.remove(chatId);
        System.out.println("Пользователь " + chatId + " отписался от уведомлений о температуре");
    }
    
    /**
     * Запускает мониторинг температуры
     */
    public void startMonitoring() {
        scheduler.scheduleAtFixedRate(() -> {
            try {
                double temperature = myHeatService.getCurrentTemperature();
                String message = String.format("🌡️ Температура: %.1f°C", temperature);
                
                // Отправляем всем подписчикам
                for (Long chatId : subscribedUsers) {
                    bot.sendTemperatureToUser(chatId, temperature);
                }
                
                System.out.println("Мониторинг: " + message + " (отправлено " + subscribedUsers.size() + " пользователям)");
                
            } catch (Exception e) {
                System.err.println("Ошибка при мониторинге температуры: " + e.getMessage());
                
                // Отправляем уведомление об ошибке всем подписчикам
                for (Long chatId : subscribedUsers) {
                    bot.sendMessage(chatId, "❌ Ошибка при получении температуры: " + e.getMessage());
                }
            }
        }, 0, 1, TimeUnit.HOURS);
    }
    
    /**
     * Останавливает мониторинг
     */
    public void stopMonitoring() {
        scheduler.shutdown();
    }
    
    /**
     * Получает количество подписчиков
     * @return количество подписчиков
     */
    public int getSubscribersCount() {
        return subscribedUsers.size();
    }
}
