/* Dedicated data/API layer. Open-Meteo is keyless; chemical records are local because no single free API safely provides label-specific facts across regions. */
const AgroAPI={
 async searchChemicals(query='',filters={}){await new Promise(r=>setTimeout(r,180));const q=query.toLowerCase().trim();return CHEMICALS.filter(c=>{const hay=[c.name,c.active,c.type,...c.crops,...c.targets].join(' ').toLowerCase();return(!q||hay.includes(q))&&(!filters.type||c.type===filters.type)&&(!filters.status||c.status===filters.status)})},
 getChemical(id){return CHEMICALS.find(c=>c.id===id)},
 async searchLocations(name){const u=`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=5&language=en&format=json`;const r=await fetch(u);if(!r.ok)throw new Error('Location service unavailable');return (await r.json()).results||[]},
 async getWeather(lat,lon){const p='temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,wind_direction_10m';const h='precipitation_probability';const u=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=${p}&hourly=${h}&forecast_days=1&timezone=auto`;const r=await fetch(u);if(!r.ok)throw new Error('Weather service unavailable');return r.json()}
};
