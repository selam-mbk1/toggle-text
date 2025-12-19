const statusText = document.getElementById("statusText");
const toggleBtn = document.getElementById("toggleBtn");

let isOn = false;

toggleBtn.addEventListener("click", function () {
    if (isOn === false) {
        statusText.textContent = "ON";
        statusText.style.color = "green";
        isOn = true;
    } else {
        statusText.textContent = "OFF";
        statusText.style.color = "red";
        isOn = false;
    }
});
