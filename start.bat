@echo off
echo Запуск MyHeat Telegram Bot...

REM Проверяем наличие Java
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo Ошибка: Java не найдена. Установите Java 11 или выше.
    pause
    exit /b 1
)

REM Проверяем наличие Maven
mvn -version >nul 2>&1
if %errorlevel% neq 0 (
    echo Ошибка: Maven не найден. Установите Maven 3.6 или выше.
    pause
    exit /b 1
)

REM Собираем проект
echo Сборка проекта...
mvn clean package -q

if %errorlevel% neq 0 (
    echo Ошибка при сборке проекта.
    pause
    exit /b 1
)

REM Запускаем бота
echo Запуск бота...
java -jar target/telegram-bot-1.0.0.jar

pause
