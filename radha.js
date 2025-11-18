function generateWeather() {
    const temp = document.getElementById("temp").value;
    const message = document.getElementById("message");

    if (temp === "") {
        message.textContent = "Please enter a temperature!";
        return;
    }

    const t = parseFloat(temp);

    if (t < 0) {
        message.textContent = "It's freezing cold! Stay warm 🧣";
    } else if (t < 15) {
        message.textContent = "It's quite chilly outside! ❄";
    } else if (t < 25) {
        message.textContent = "The weather is pleasant 😊";
    } else if (t < 35) {
        message.textContent = "It's getting warm 🌤";
    } else {
        message.textContent = "It's very hot! Stay hydrated ☀";
    }
}