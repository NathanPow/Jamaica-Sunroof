/**\
 * Pseudocode
 * 1. Map
 * 2. Energy Calculation
 * 3.ROI calculatio
 */


/***Map Section using Leaflet.js(too confusing tbh)*/

//Make a map object
const map = L.map('jamaica-map').setView([18.1096, -77.2975], 8);

//Add Base tiles (the actual map imagery)

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
 }).addTo(map);

 //Intilaize marker - Add a marker to use on a location
 L.marker([17.9970, -76.7936])
    .addTo(map)
    .bindPopup('Kingston - Capital of Jamaica')
    .openPopup();

 // Step 4: Add some helpful feedback
        console.log('Leaflet map initialized successfully!');
        console.log('Map center:', map.getCenter());
        console.log('Zoom level:', map.getZoom());




/***Solar Calculator section */
// First let's define all variables
const parishLatitudes = {
    "kingston": 17.9970,
    "clarendon": 17.9555,
    "st-andrew": 18.0500,
    "st-catherine": 18.0000,
    "manchester": 18.0333,
    "westmoreland": 18.2667,
    "st-ann": 18.4333,
    "st-mary": 18.1500,
    "st-thomas": 17.9000,
    "portland": 18.1667,
    "st-james": 18.4667,
    "trelawny": 18.3500,
    "hanover": 18.4167,
    "st-elizabeth": 18.0833
};

const parishSolarData = {
    "kingston": { dailyIrradiation: 5.2, peakSunHours: 5.8 },
    "clarendon": { dailyIrradiation: 5.4, peakSunHours: 6.1 },
    "st-andrew": { dailyIrradiation: 5.3, peakSunHours: 5.9 },
    "st-catherine": { dailyIrradiation: 5.3, peakSunHours: 5.9 },
    "manchester": { dailyIrradiation: 5.1, peakSunHours: 5.7 },
    "westmoreland": { dailyIrradiation: 5.5, peakSunHours: 6.2 },
    "st-ann": { dailyIrradiation: 5.4, peakSunHours: 6.0 },
    "st-mary": { dailyIrradiation: 5.2, peakSunHours: 5.8 },
    "st-thomas": { dailyIrradiation: 5.0, peakSunHours: 5.6 },
    "portland": { dailyIrradiation: 4.8, peakSunHours: 5.2 },
    "st-james": { dailyIrradiation: 5.3, peakSunHours: 5.9 },
    "trelawny": { dailyIrradiation: 5.4, peakSunHours: 6.0 },
    "hanover": { dailyIrradiation: 5.3, peakSunHours: 5.9 },
    "st-elizabeth": { dailyIrradiation: 5.6, peakSunHours: 6.3 }
};

//User Inputs
let latitude;
let selectedDate;
let hourDecimal;
let irradiance;


//Ouput Variables 
let dayNumber;
let solarDeclination;
let hourAngle;
let solarAltitude;
let zenithAngle;
let solarAzimuth;
let optimalAzimuth = 180;
let optimalTilt;
let peakSunHours;
let dailyIrradiation;
let incidenceAngle;


// Event Listener
const btn1 = document.querySelector('#btn1');

btn1.addEventListener('click', () => {
    calcSolarEnergy();
});


function calcSolarEnergy() {
    // Get user inputs
    const parish = document.getElementById('parish').value;
    const dateString = document.getElementById('date').value;

    const timeString = document.getElementById('time').value;
    const irradiance = parseFloat(document.getElementById('irradiance').value);


    // Validate inputs
    if (!parish) {
        alert('Please select a parish');
        return;
    }
    if (!dateString) {
        alert('Please select a date');
        return;
    }
    if (!timeString) {
        alert('Please select a time');
        return;
    }
    if (isNaN(irradiance) || irradiance < 0) {
        alert('Please enter a valid irradiance value');
        return;
    }

    // Set variables from user inputs
    latitude = parishLatitudes[parish];
    selectedDate = new Date(dateString);
    const [hours, minutes] = timeString.split(':').map(Number);
    hourDecimal = hours + (minutes / 60);



    // Convert degrees to radians helper
    const toRad = (deg) => deg * Math.PI / 180;
    const toDeg = (rad) => rad * 180 / Math.PI;



    // Calculate day number of year (1-365)
    const start = new Date(selectedDate.getFullYear(), 0, 0);
    const diff = selectedDate - start;
    const oneDay = 1000 * 60 * 60 * 24;
    dayNumber = Math.floor(diff / oneDay);



    // Solar declination (δ)
    solarDeclination = toDeg(Math.asin(0.39795 * Math.cos(toRad(0.98563 * (dayNumber - 173)))));


    // Hour angle (h)
    hourAngle = 15 * (hourDecimal - 12);



    // Solar altitude (α)
    const sinAlpha = Math.sin(toRad(latitude)) * Math.sin(toRad(solarDeclination)) + 
                     Math.cos(toRad(latitude)) * Math.cos(toRad(solarDeclination)) * Math.cos(toRad(hourAngle));
    solarAltitude = toDeg(Math.asin(sinAlpha));


    // Zenith angle (θz)
    zenithAngle = 90 - solarAltitude;

    // Solar azimuth (γs)
    const cosAzimuth = (Math.sin(toRad(solarDeclination)) * Math.cos(toRad(latitude)) - 
                       Math.cos(toRad(solarDeclination)) * Math.sin(toRad(latitude)) * Math.cos(toRad(hourAngle))) / 
                       Math.cos(toRad(solarAltitude));
    solarAzimuth = toDeg(Math.acos(cosAzimuth));


    // Optimal tilt (β) - approximately equal to latitude
    optimalTilt = latitude;


    // Get solar data from parish
    peakSunHours = parishSolarData[parish].peakSunHours;
    dailyIrradiation = parishSolarData[parish].dailyIrradiation;


    // Incidence angle (θ) - angle between sun rays and panel normal
    const cosIncidence = Math.cos(toRad(zenithAngle)) * Math.cos(toRad(optimalTilt)) + 
                         Math.sin(toRad(zenithAngle)) * Math.sin(toRad(optimalTilt)) * Math.cos(toRad(solarAzimuth - optimalAzimuth));
    incidenceAngle = toDeg(Math.acos(cosIncidence));


    // Update HTML with calculated values
    document.getElementById('latitude').textContent = latitude.toFixed(4) + '°';
    document.getElementById('day-number').textContent = dayNumber;
    document.getElementById('solar-declination').textContent = solarDeclination.toFixed(2) + '°';
    document.getElementById('hour-angle').textContent = hourAngle.toFixed(2) + '°';
    document.getElementById('solar-altitude').textContent = solarAltitude.toFixed(2) + '°';
    document.getElementById('zenith-angle').textContent = zenithAngle.toFixed(2) + '°';
    document.getElementById('solar-azimuth').textContent = solarAzimuth.toFixed(2) + '°';
    document.getElementById('optimal-azimuth').textContent = optimalAzimuth + '°';
    document.getElementById('optimal-tilt').textContent = optimalTilt.toFixed(2) + '°';
    document.getElementById('peak-sun-hours').textContent = peakSunHours + ' hours';
    document.getElementById('daily-irradiation').textContent = dailyIrradiation + ' kWh/m²';
    document.getElementById('incidence-angle').textContent = incidenceAngle.toFixed(2) + '°';

    // Console logs for testing
    console.log("Day Number (dₙ):", dayNumber);
    console.log("Solar Declination (δ):", solarDeclination.toFixed(2) + "°");
    console.log("Hour Angle (h):", hourAngle.toFixed(2) + "°");
    console.log("Solar Altitude (α):", solarAltitude.toFixed(2) + "°");
    console.log("Zenith Angle (θz):", zenithAngle.toFixed(2) + "°");
    console.log("Solar Azimuth (γs):", solarAzimuth.toFixed(2) + "°");
    console.log("Optimal Azimuth:", optimalAzimuth + "°");
    console.log("Optimal Tilt Angle (β):", optimalTilt.toFixed(2) + "°");
    console.log("Peak Sun Hours (PSH):", peakSunHours + " hours");
    console.log("Daily Irradiation:", dailyIrradiation + " kWh/m²");
    console.log("Incidence Angle (θ):", incidenceAngle.toFixed(2) + "°");
    console.log("Latitude (φ):", latitude.toFixed(4) + "°");
    console.log("User Irradiance:", irradiance + " W/m²");
}




