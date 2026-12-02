/* Находим кнопку на странице */
const button = document.querySelector('button');

/* Вешаем обработчик клика */
button.addEventListener('click', function() {
	alert('Баг не спрячется, если знать, где искать 🔍');
});