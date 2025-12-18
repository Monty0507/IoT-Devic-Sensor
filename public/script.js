async function fetchSensorData() {
    const response = await fetch("/sensor-data");
    const data = await response.json();

    const container = document.getElementById("sensorContainer");
    container.innerHTML = "";

    data.forEach(sensor => {
        const div = document.createElement("div");
        div.className = "sensor";

        div.innerHTML = `
            <h3>${sensor.sensorId} (${sensor.location})</h3>
            <p>🌡 Temperature: ${sensor.temperature} °C</p>
            <p>💧 Humidity: ${sensor.humidity} %</p>
            ${sensor.alert ? "<p class='alert'>⚠ ALERT: High Temperature!</p>" : ""}
            <p><small>${sensor.timestamp}</small></p>
        `;

        container.appendChild(div);
    });
}

setInterval(fetchSensorData, 5000);
fetchSensorData();
