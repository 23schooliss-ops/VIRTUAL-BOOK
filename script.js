alert("Hello World !")
document.addEventListener('DOMContentLoaded', () => {
    const textElement = document.getElementById('story-text');
    
    // Улучшенный текст, который будет выводиться посимвольно
    const story = `
Пару лет назад в соседнем доме произошло убийство. Камеры ничего не записали, и полиция была в недоумении: кто мог это совершить? Через пару дней произошло еще одно убийство.

Я — шериф полиции. На месте второго преступления мы нашли улику: пулю калибра 9 мм. Шаги вели к дому одного из сотрудников моего отдела. Но, как оказалось, это была ловушка. Внутри дома была бомба. После того как мы выбили дверь, бомба сдетонировала. Половина моих солдат погибла от взрыва.

После этого убийца наконец объявился. Я достал свой Glock 17 и выпустил три пули. Убийца упал намертво, не успев достать свой пистолет. Им оказался тот самый сотрудник, в чьем доме была бомба.
    `.trim();

    let charIndex = 0;
    const typingSpeed = 50; // Скорость печати (в миллисекундах)

    // Функция, реализующая эффект печатной машинки
    function typeWriter() {
        if (charIndex < story.length) {
            // Добавляем следующий символ
            textElement.innerHTML += story.charAt(charIndex);
            charIndex++;
            
            // Продолжаем вызов функции, пока текст не закончится
            setTimeout(typeWriter, typingSpeed);
        } else {
            // Когда весь текст напечатан, убираем мигающий курсор и его анимацию
            textElement.style.borderRight = 'none';
            textElement.style.animation = 'none'; 
        }
    }

    // Настраиваем начальное состояние курсора и анимации
    textElement.style.borderRight = '.15em solid var(--horror-red)';
    textElement.style.animation = 'blink-caret 0.75s step-end infinite';
    
    // Запускаем анимацию печати через небольшую задержку
    setTimeout(typeWriter, 1000); 
});