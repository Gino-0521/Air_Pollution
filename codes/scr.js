const apiKey = '9ab8f9789b546c8cd2872faffa18eb85922ad8c1';
const regions = [
    { country: "Brunei", cities: ["bandar-seri-begawan", "kualabelait", "seria", "tutong"] },
    { country: "Myanmar", cities: ["yangon", "mandalay", "naypyidaw", "bago", "taunggyi"] },
    { country: "Cambodia", cities: ["phnompenh", "siemreap"] },
    { country: "Timor-Leste", cities: ["dili", "baucau"] },
    { country: "Indonesia", cities: ["jakarta", "surabaya", "bandung", "medan"] },
    { country: "Laos", cities: ["vientiane", "luangprabang"] },
    { country: "Malaysia", cities: ["kualalumpur", "penang", "johor", "kelantan", "terengganu", "perak", "negeri sembilan"] },
    { country: "Philippines", cities: ["manila", "cebu", "davao", "quezon"] },
    { country: "Singapore", cities: ["singapore"] },
    { country: "Thailand", cities: ["bangkok", "chiangmai", "phuket", "pattaya"] },
    { country: "Vietnam", cities: ["hanoi", "hochiminh", "danang", "hue"] }
];

function createWidget(country, city, aqiData) {
    const container = document.createElement('div');
    container.classList.add('aqi-widget');

    container.innerHTML = `
        <div class="aqi-box" style="background-color: ${aqiData.style.backgroundColor}; color: ${aqiData.style.color};" data-status="${aqiData.impact}">
            <div class="aqi-value">${aqiData.aqi}</div>
            <div class="aqi-status">${aqiData.impact}</div>
        </div>
        <p><strong>${country} - ${city}</strong></p>
        <p>Updated on ${aqiData.time}</p>
        <p>PM2.5: ${aqiData.pm25 || 'N/A'}</p>
        <p>PM10: ${aqiData.pm10 || 'N/A'}</p>
        <p>O₃: ${aqiData.o3 || 'N/A'}</p>
        <p>NO₂: ${aqiData.no2 || 'N/A'}</p>
        <p>SO₂: ${aqiData.so2 || 'N/A'}</p>
    `;

    document.getElementById('city-aqi-container').appendChild(container);
}

function fetchAQIData(country, city) {
    const url = `https://api.waqi.info/feed/${city}/?token=${apiKey}`;
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.status === "ok") {
                const aqiData = data.data;
                const aqi = aqiData.aqi;
                const impact = aqi <= 50 ? 'Good' : aqi <= 100 ? 'Moderate' : aqi <= 150 ? 'Unhealthy for Sensitive Groups' : aqi <= 200 ? 'Unhealthy' : aqi <= 300 ? 'Very Unhealthy' : 'Hazardous';
                const backgroundColor = aqi <= 50 ? '#009966' : aqi <= 100 ? '#ffde33' : aqi <= 150 ? '#ff9933' : aqi <= 200 ? '#cc0033' : aqi <= 300 ? '#660099' : '#7e0023';
                const color = '#fff';

                createWidget(country, city, {
                    aqi: aqi,
                    impact: impact,
                    style: { backgroundColor: backgroundColor, color: color },
                    time: new Date(aqiData.time.s).toLocaleString(),
                    pm25: aqiData.iaqi.pm25 ? aqiData.iaqi.pm25.v : null,
                    pm10: aqiData.iaqi.pm10 ? aqiData.iaqi.pm10.v : null,
                    o3: aqiData.iaqi.o3 ? aqiData.iaqi.o3.v : null,
                    no2: aqiData.iaqi.no2 ? aqiData.iaqi.no2.v : null,
                    so2: aqiData.iaqi.so2 ? aqiData.iaqi.so2.v : null
                });
            }
        })
        .catch(error => console.error('Error fetching AQI data:', error));
}

regions.forEach(region => {
    region.cities.forEach(city => fetchAQIData(region.country, city));
});

document.getElementById('search').addEventListener('input', function (e) {
    const searchTerm = e.target.value.toLowerCase();
    const widgets = document.querySelectorAll('.aqi-widget');

    widgets.forEach(widget => {
        const cityName = widget.textContent.toLowerCase();
        if (cityName.includes(searchTerm)) {
            widget.classList.remove('hidden');
        } else {
            widget.classList.add('hidden');
        }
    });
});


