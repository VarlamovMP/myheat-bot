@echo off
echo Тестирование MyHeat API...
echo.

java -cp "target\classes;target\dependency\*" com.myheat.bot.TestMyHeatApi

echo.
echo Нажмите любую клавишу для продолжения...
pause > nul


