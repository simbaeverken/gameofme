function checkAnswer(answer) {
    let result = document.getElementById('result');
    if (answer === 'Март') {
        result.innerHTML = "Верно!";
    } else {
        result.innerHTML = "Неверно!";
    }
}
