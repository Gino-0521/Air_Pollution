const apiKey = '9ab8f9789b546c8cd2872faffa18eb85922ad8c1';
const bingMapsKey = 'AkOoYrY7m5IPz8GZZ9DsA5uJsX33vTF8i7hUQQbcU5-PtDHwQaBqO1OqSYoNC_O-';
let map;

// Sample city data for each country
const countries = [
    { name: 'Brunei', city: { name: 'Bandar Seri Begawan', lat: 4.9407, lon: 114.9481 } },
    { name: 'Burma (Myanmar)', city: { name: 'Yangon', lat: 16.8661, lon: 96.1951 } },
    { name: 'Cambodia', city: { name: 'Phnom Penh', lat: 11.5564, lon: 104.9282 } },
    { name: 'Timor-Leste', city: { name: 'Dili', lat: -8.5586, lon: 125.5736 } },
    { name: 'Indonesia', city: { name: 'Jakarta', lat: -6.2088, lon: 106.8456 } },
    { name: 'Laos', city: { name: 'Vientiane', lat: 17.9757, lon: 102.6331 } },
    { name: 'Malaysia', city: { name: 'Kuala Lumpur', lat: 3.139, lon: 101.6869 } },
    { name: 'Philippines', city: { name: 'Manila', lat: 14.5995, lon: 120.9842 } },
    { name: 'Singapore', city: { name: 'Singapore', lat: 1.3521, lon: 103.8198 } },
    { name: 'Thailand', city: { name: 'Bangkok', lat: 13.7563, lon: 100.5018 } },
    { name: 'Vietnam', city: { name: 'Hanoi', lat: 21.0278, lon: 105.8342 } }
];

function loadMap() {
    map = new Microsoft.Maps.Map('#map', {
        credentials: bingMapsKey,
        center: new Microsoft.Maps.Location(10, 105), // Centered on Southeast Asia
        zoom: 4
    });

    // Fetch AQI data for each city
    countries.forEach(country => fetchAQI(country.city, country.name));
}

async function fetchAQI(city, countryName) {
    const url = `https://api.waqi.info/feed/${city.name}/?token=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.status === "ok") {
            const aqi = data.data.aqi;
            addPushpin(city, aqi, countryName);
        } else {
            console.error(`Error fetching AQI data for ${city.name}: ${data.data}`);
        }
    } catch (error) {
        console.error(`An error occurred while fetching AQI data for ${city.name}: ${error.message}`);
    }
}

function addPushpin(city, aqi, countryName) {
    const location = new Microsoft.Maps.Location(city.lat, city.lon);
    const pin = new Microsoft.Maps.Pushpin(location, {
        title: `${city.name}, ${countryName}`,
        subTitle: `AQI: ${aqi}`,
        text: aqi.toString()
    });

    map.entities.push(pin);
}

