const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");

themeToggle.addEventListener("click", () => {
    root.classList.toggle('dark');
})