function sendAlert(type) {
  let alerts = JSON.parse(localStorage.getItem("alerts")) || [];

  let newAlert = {
    type: type,
    location: "Floor 2 - Room 205",
    time: new Date().toLocaleTimeString()
  };

  alerts.push(newAlert);
  localStorage.setItem("alerts", JSON.stringify(alerts));

  alert("🚨 Emergency Sent!");
}

function startVoice() {
  const recognition = new webkitSpeechRecognition();

  recognition.onresult = function(event) {
    let text = event.results[0][0].transcript;

    if (text.toLowerCase().includes("fire")) {
      sendAlert("Fire");
    } else {
      sendAlert("General Emergency");
    }
  };

  recognition.start();
}

function loadAlerts() {
  let alerts = JSON.parse(localStorage.getItem("alerts")) || [];

  let html = "";

  alerts.forEach(a => {
    html += `
      <div style="margin:10px;padding:10px;background:white;">
        <h3>🚨 ${a.type}</h3>
        <p>📍 ${a.location}</p>
        <p>⏰ ${a.time}</p>
      </div>
    `;
  });

  document.getElementById("list").innerHTML = html;
}