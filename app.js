
const elements = {
    time: document.getElementById("currentTime"),
    distance: document.getElementById("distanceValue"),
    distanceStatus: document.getElementById("distanceStatus"),
    pir: document.getElementById("pirValue"),
    pirDescription: document.getElementById("pirDescription"),
    buzzer: document.getElementById("buzzerValue"),
    security: document.getElementById("securityStatus"),
    securityDescription: document.getElementById("securityDescription"),
    hcToggle: document.getElementById("hcToggle"),
    pirToggle: document.getElementById("pirToggle"),
    hcState: document.getElementById("hcState"),
    pirState: document.getElementById("pirState"),
    device: document.getElementById("deviceStatus"),
    deviceDescription: document.getElementById("deviceDescription")
};

let sensorState = {
    hcEnabled: true,
    pirEnabled: true,
    distance: 45.5,
    pir: false
};

function updateClock() {
    elements.time.textContent =
        new Date().toLocaleTimeString("id-ID");
}

function updateDashboard() {
    const warning =
        (sensorState.hcEnabled &&
         sensorState.distance >= 0 &&
         sensorState.distance < 10) ||
        (sensorState.pirEnabled && sensorState.pir);

    elements.distance.textContent =
        sensorState.hcEnabled
        ? sensorState.distance.toFixed(1)
        : "--";

    elements.distanceStatus.textContent =
        !sensorState.hcEnabled
        ? "Sensor dinonaktifkan"
        : sensorState.distance < 10
        ? "Objek berada dalam zona kritis"
        : "Jarak dalam batas aman";

    elements.pir.textContent =
        !sensorState.pirEnabled
        ? "DISABLED"
        : sensorState.pir
        ? "MOTION DETECTED"
        : "NO MOTION";

    elements.pirDescription.textContent =
        sensorState.pir
        ? "Gerakan terdeteksi"
        : "Tidak ada gerakan";

    elements.buzzer.textContent =
        warning ? "ACTIVE" : "OFF";

    elements.security.textContent =
        warning ? "WARNING!" : "SAFE";

    elements.security.style.color =
        warning ? "#ff5555" : "#27d98b";

    elements.securityDescription.textContent =
        warning
        ? "Aktivitas mencurigakan terdeteksi"
        : "Tidak ada ancaman terdeteksi";

    elements.hcState.textContent =
        sensorState.hcEnabled ? "ON" : "OFF";

    elements.pirState.textContent =
        sensorState.pirEnabled ? "ON" : "OFF";
    
    elements.device.textContent = "DEMO";
    elements.deviceDescription.textContent =
        "Mode simulasi aktif";
}

elements.hcToggle.addEventListener("change", (event) => {
    sensorState.hcEnabled = event.target.checked;
    updateDashboard();
});

elements.pirToggle.addEventListener("change", (event) => {
    sensorState.pirEnabled = event.target.checked;
    updateDashboard();
});

// Simulasi sensor
setInterval(() => {
    sensorState.distance =
        Number((5 + Math.random() * 65).toFixed(1));

    sensorState.pir = Math.random() > 0.85;

    updateDashboard();
}, 3000);

updateClock();
updateDashboard();

setInterval(updateClock, 1000);

console.log("Smart Security Dashboard berhasil dijalankan.");
