/* Site-wide, local bilingual content; no external translation requests. */
(function () {
    "use strict";
    const root = document.documentElement;
    const key = "ll-academic-lang";
    const button = document.getElementById("language-switch");
    function apply(lang) {
        root.lang = lang;
        if (button) {
            const label = lang === "zh-CN" ? "Switch to English" : "切换为中文";
            button.setAttribute("aria-label", label);
            button.setAttribute("title", label);
            button.setAttribute("aria-pressed", String(lang === "zh-CN"));
        }
        try { localStorage.setItem(key, lang); } catch (e) {}
        window.dispatchEvent(new Event("resize"));
    }
    if (button) {
        button.addEventListener("click", function () {
            apply(root.lang === "zh-CN" ? "en" : "zh-CN");
        });
    }
    apply(root.lang === "zh-CN" ? "zh-CN" : "en");
}());
