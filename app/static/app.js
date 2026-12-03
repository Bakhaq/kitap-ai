// №14: CSP script-src 'self' inline onsubmit-ке тыйым салады,
// сондықтан жою/тоқтату алдындағы растау осы сыртқы файлда.
document.addEventListener("submit", function (e) {
    var msg = e.target.getAttribute("data-confirm");
    if (msg && !window.confirm(msg)) {
        e.preventDefault();
    }
});
