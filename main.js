function setLanguage(lang) {
    localStorage.setItem('language', lang);
    window.location.href = 'info.html';
}
function showPopup(title, text) {
    document.getElementById('popup-content').innerHTML = `<h3>${title}</h3><p>${text}</p>`;
    document.getElementById('popup').classList.remove('hidden');
}
function closePopup() {
    document.getElementById('popup').classList.add('hidden');
}
