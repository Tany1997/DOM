/*Функция выводит на место тега р информацию в браузере при нажатии кнопки (тега button)*/ 
function showInfo(){
/*обращение к тегу р. textContent-указывает информацию на место тега. */   document.getElementById('out').textContent = "Браузер:"+ navigator.userAgent+"\n"+"Язык"+navigator.language +"Имя браузера:"+navigator.appName+"Версия браузера:"+navigator.appVersion+"Платформа:"+navigator.appVersion;}
function press(){
    location.reload();
}
function info(){
     document.getElementById('out1').textContent = "Ширина экрана:"+ screen.width+"Высота экрана:"+ screen.height+"ширина:";

   }
function goTo(){
  location.href="https://www.google.com"
}
function openWin(){
  window.open("https://www.google.com","google","width=500,height=500")
}