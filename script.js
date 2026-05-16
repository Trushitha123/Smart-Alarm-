let alarms = [];

// LIVE CLOCK
setInterval(() => {
    let now = new Date();

    let h = now.getHours().toString().padStart(2, "0");
    let m = now.getMinutes().toString().padStart(2, "0");
    let s = now.getSeconds().toString().padStart(2, "0");

    document.getElementById("clock").innerText = `${h}:${m}:${s}`;

    checkAlarms(`${h}:${m}`);
}, 1000);

// ADD ALARM
function addAlarm() {
    let time = document.getElementById("alarmTime").value;

    if (!time) return;

    alarms.push(time);
    renderAlarms();
}

// SHOW ALARMS
function renderAlarms() {
    let list = document.getElementById("alarmList");
    list.innerHTML = "";

    alarms.forEach((time, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <span>${time}</span>
            <button onclick="deleteAlarm(${index})">Delete</button>
        `;

        list.appendChild(li);
    });
}

// DELETE ALARM
function deleteAlarm(index) {
    alarms.splice(index, 1);
    renderAlarms();
}

// CHECK ALARMS
function checkAlarms(currentTime) {
    if (alarms.includes(currentTime)) {
        document.getElementById("sound").play();
        alert("⏰ Alarm Ringing!");

        // keep ringing until manual stop
        setTimeout(() => {
            document.getElementById("sound").pause();
            document.getElementById("sound").currentTime = 0;
        }, 5000);
    }
}