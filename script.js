// let is24Hour = false;

// // 1. Update Clock & Background
// function updateClock() {
//     const now = new Date();
//     let h = now.getHours();
//     let m = now.getMinutes();
//     let s = now.getSeconds();
//     let ampm = h >= 12 ? 'PM' : 'AM';

//     // Background & Face Logic
//     const body = document.getElementById('body-bg');
//     const mouth = document.getElementById('mouth');

//     if (h >= 5 && h < 12) {
//         body.className = 'morning';
//         mouth.className = 'mouth'; 
//     } else if (h >= 12 && h < 18) {
//         body.className = 'afternoon';
//         mouth.className = 'mouth';
//     } else if (h >= 18 && h < 20) {
//         body.className = 'evening';
//     } else {
//         body.className = 'night';
//         mouth.className = 'mouth sleepy'; // Night reaction
//     }

//     // Format Logic
//     if (!is24Hour) {
//         h = h % 12 || 12;
//     }

//     document.getElementById('hours').innerText = h < 10 ? '0' + h : h;
//     document.getElementById('minutes').innerText = m < 10 ? '0' + m : m;
//     document.getElementById('seconds').innerText = s < 10 ? '0' + s : s;
//     document.getElementById('ampm').innerText = is24Hour ? '' : ampm;
//     document.getElementById('date-text').innerText = now.toDateString();
// }

// // 2. Eyes Follow Mouse
// document.addEventListener('mousemove', (e) => {
//     const pupils = document.querySelectorAll('.pupil');
//     pupils.forEach(pupil => {
//         let rect = pupil.getBoundingClientRect();
//         let x = (e.clientX - rect.left) / 30;
//         let y = (e.clientY - rect.top) / 30;
//         pupil.style.transform = `translate(${x}px, ${y}px)`;
//     });
// });

// // 3. World Time Search (Using Free API)
// async function getWorldTime() {
//     const city = document.getElementById('cityInput').value;
//     const resText = document.getElementById('world-res');
//     if (!city) return alert("Please enter a city");

//     try {
//         resText.innerText = "Searching...";
//         // Note: Using a timezone search API (Geonames or similar is better, but for simplicity we use native JS Intl)
//         const options = { timeStyle: 'medium', timeZone: `Asia/${city}` }; // Simple check
//         const time = new Intl.DateTimeFormat('en-GB', {
//             timeZone: city.replace(" ", "_"),
//             timeStyle: 'medium'
//         }).format(new Date());
//         resText.innerText = `Current time in ${city}: ${time}`;
//     } catch (err) {
//         resText.innerText = "City not found. Try 'Europe/London' format.";
//     }
// }

// function toggleFormat() { is24Hour = !is24Hour; }

// setInterval(updateClock, 1000);
// updateClock();


let is24Hour = false;
let currentCityTimezone = null; // World search ke liye variable

// 1. Function jo background change karega (Time ke mutabiq)
function updateTheme(hours) {
    const body = document.getElementById('body-bg');
    const mouth = document.getElementById('mouth');

    if (hours >= 5 && hours < 12) {
        body.className = 'morning';
        mouth.className = 'mouth'; 
    } else if (hours >= 12 && hours < 18) {
        body.className = 'afternoon';
        mouth.className = 'mouth';
    } else if (hours >= 18 && hours < 20) {
        body.className = 'evening';
        mouth.className = 'mouth';
    } else {
        body.className = 'night';
        mouth.className = 'mouth sleepy';
    }
}

// 2. Main Clock Function
function updateClock() {
    let now = new Date();
    
    // Agar user ne city search ki hai, to wahan ka time nikalen
    if (currentCityTimezone) {
        let cityDate = new Date(new Date().toLocaleString("en-US", {timeZone: currentCityTimezone}));
        now = cityDate;
    }

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();
    let ampm = h >= 12 ? 'PM' : 'AM';

    // Theme update karein
    updateTheme(h);

    // Format logic
    if (!is24Hour) {
        h = h % 12 || 12;
    }

    document.getElementById('hours').innerText = h < 10 ? '0' + h : h;
    document.getElementById('minutes').innerText = m < 10 ? '0' + m : m;
    document.getElementById('seconds').innerText = s < 10 ? '0' + s : s;
    document.getElementById('ampm').innerText = is24Hour ? '' : ampm;
    document.getElementById('date-text').innerText = now.toDateString();
}

// 3. World Time Search - Ab ye main clock ko update karega!
function getWorldTime() {
    let city = document.getElementById('cityInput').value.trim();
    const resText = document.getElementById('world-res');
    
    if (!city) {
        currentCityTimezone = null; // Wapis local time par aa jaye
        return alert("Please enter a city name");
    }

    try {
        // City format sahi karein (e.g. London -> Europe/London)
        let zone = city.includes('/') ? city : `Asia/${city}`;
        
        // Check karein ke timezone valid hai ya nahi
        new Intl.DateTimeFormat('en-GB', { timeZone: zone }); 
        
        currentCityTimezone = zone; // Global variable set karein
        resText.innerText = `Showing time for: ${city}`;
        resText.style.color = "#ff3f34";
        resText.style.fontWeight = "bold";

    } catch (err) {
        alert("City not found! Try 'Europe/London' or 'America/New_York'");
        currentCityTimezone = null;
    }
}

// 4. Eyes movement logic
document.addEventListener('mousemove', (e) => {
    const pupils = document.querySelectorAll('.pupil');
    pupils.forEach(pupil => {
        let rect = pupil.getBoundingClientRect();
        let x = (e.clientX - rect.left) / 30;
        let y = (e.clientY - rect.top) / 30;
        pupil.style.transform = `translate(${x}px, ${y}px)`;
    });
});

function toggleFormat() { is24Hour = !is24Hour; }

setInterval(updateClock, 1000);
updateClock();