@echo off
echo Тестирование нового MyHeat API...
echo.

java -cp "target\classes;target\dependency\*" com.myheat.bot.service.MyHeatService

pause


