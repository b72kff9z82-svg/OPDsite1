// переключает тему со светлой на темную
// ждет загрузку
document.addEventListener('DOMContentLoaded', function() {
// добавляет класс дарк-тем к боди
    var saved = localStorage.getItem('theme');
// saved строго ровно dark
    if (saved === 'dark') {
// обращаемся к боди, classList-свойство, кот. хранит все списки css классов, примененных в тегу
        document.body.classList.add('dark-theme');
    }
    var btnTheme = document.getElementById('theme');
    if (btnTheme) {
        btnTheme.addEventListener('click', function() {
// если класса дарк-тем нет в боди, toggle добавляет его
            document.body.classList.toggle('dark-theme');
// проверяет есть ли класс у боди и сохраняет результат в dark
            var dark = document.body.classList.contains('dark-theme');
            if (dark) {
// сохраняет дарк по ключу theme
                localStorage.setItem('theme', 'dark');
            }
            else {
                localStorage.setItem('theme', 'light');
            }
        });
    }
});