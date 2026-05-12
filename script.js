window.addEventListener("scroll", function () {
    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.style.background = "#111827";
        nav.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
    } else {
        nav.style.background = "#1e1b4b";
        nav.style.boxShadow = "none";
    }
});