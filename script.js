// Зберігаємо інфо про браузер та ОС
const info = {
    platform: navigator.platform,
    userAgent: navigator.userAgent,
    language: navigator.language,
    cookiesEnabled: navigator.cookieEnabled
};
localStorage.setItem("browserInfo", JSON.stringify(info));

// Виводимо у футері
const browserInfoDiv = document.getElementById("browserInfo");
browserInfoDiv.textContent = JSON.stringify(info, null, 2);

// Отримання коментарів з JSONPlaceholder (номер варіанту - наприклад, 3)
fetch('https://jsonplaceholder.typicode.com/posts/3/comments')
    .then(res => res.json())
    .then(comments => {
        const commentsDiv = document.getElementById("comments");
        comments.forEach(comment => {
            const p = document.createElement("p");
            p.innerHTML = `<strong>${comment.name}</strong> (${comment.email}):<br>${comment.body}`;
            commentsDiv.appendChild(p);
        });
    });

// Модальне вікно через 60 секунд
setTimeout(() => {
    document.getElementById("modal").style.display = "block";
}, 60000);

// Перемикач теми
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("night");
});

// Автоматичне встановлення теми
const now = new Date();
const hour = now.getHours();
if (hour < 7 || hour >= 19) {
    document.body.classList.add("night");
}


