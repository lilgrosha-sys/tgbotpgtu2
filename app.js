// Получаем объект Telegram WebApp (встроенный в Telegram)
let tg = window.Telegram.WebApp;

// Расширяем окно приложения (чтобы оно не было узким)
tg.expand();

// Настраиваем цвета основной кнопки Telegram (зелёная внизу)
tg.MainButton.textColor = "#FFFFFF";
tg.MainButton.color = "#2cab37";

// Переменная, в которой будем хранить выбранный фильм
let selectedFilm = "";

// Находим кнопки по ID
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let btn4 = document.getElementById("btn4");

// Каждая кнопка при нажатии задаёт свой фильм и показывает зелёную кнопку

btn1.addEventListener("click", function () {
  selectedFilm = "ironya";
  tg.MainButton.setText("Показать цитату из «Иронии судьбы»");
  tg.MainButton.show();
});

btn2.addEventListener("click", function () {
  selectedFilm = "brat";
  tg.MainButton.setText("Показать цитату из «Брата»");
  tg.MainButton.show();
});

btn3.addEventListener("click", function () {
  selectedFilm = "moskva";
  tg.MainButton.setText("Показать цитату из «Москвы слезам не верит»");
  tg.MainButton.show();
});

btn4.addEventListener("click", function () {
  selectedFilm = "golubi";
  tg.MainButton.setText("Показать цитату из «Любви и голубей»");
  tg.MainButton.show();
});

// Когда пользователь нажимает зелёную кнопку Telegram — отправляем данные в бота
Telegram.WebApp.onEvent("mainButtonClicked", function () {
  tg.sendData(selectedFilm); // сюда уйдёт строка ("ironya", "brat" и т.д.)
});
