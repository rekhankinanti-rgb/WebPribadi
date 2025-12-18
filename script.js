function openGreet(button) {
    button.classList.add("bounce");

    setTimeout(() => {
        button.classList.remove("bounce");
    }, 500);

    document.getElementById("greetModal").style.display = "flex";
}

function closeGreet() {
    document.getElementById("greetModal").style.display = "none";
}

function sendMessage() {
    const message = document.getElementById("userMessage").value.trim();

    if (message === "") {
        alert("Pesan tidak boleh kosong 😊");
        return;
    }

    alert("Terima kasih! Pesan Anda sudah terkirim 🙏");
    document.getElementById("userMessage").value = "";
    closeGreet();
}

/* Scroll nav ke tengah */
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        const y = target.getBoundingClientRect().top + window.pageYOffset;
        const offset = window.innerHeight / 2 - target.offsetHeight / 2;

        window.scrollTo({
            top: y - offset,
            behavior: "smooth"
        });
    });
});
