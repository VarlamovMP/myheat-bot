@echo off
echo Тестирование MyHeat Telegram Bot...
echo.
echo Запуск бота на 10 секунд для проверки...
timeout /t 10 /nobreak > nul
echo.
echo Бот должен быть запущен. Проверьте Telegram: @TempMy66A_bot
echo.
echo Для остановки нажмите Ctrl+C
java -jar target/telegram-bot-1.0.0.jar
