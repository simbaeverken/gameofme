function sendMessage() {
    let input = document.getElementById('user-input');
    let text = input.value.trim();
    if (!text) return;
    let chat = document.getElementById('chat-box');
    chat.innerHTML += `<div><b>Вы:</b> ${text}</div>`;
    let answer = "Интересный вопрос! Пока я знаю только, что March — это Март.";
    chat.innerHTML += `<div><b>Бот:</b> ${answer}</div>`;
    input.value = '';
}
