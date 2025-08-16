const button = document.getElementById("searchButton");
const city = document.getElementById("city");

const cityLoc = document.getElementById("city-loc");
const cityTime = document.getElementById("city-time");
const cityTemp = document.getElementById("city-temp");

async function getData(cityName){
    const promise = await fetch(`http://api.weatherapi.com/v1/current.json?key=2a1a23d339904c2fba7103610241706&q=${cityName}&aqi=yes`);

    return await promise.json();
}

button.addEventListener('click',async () => {
    const inputCity = city.value;
    const result = await getData(inputCity);
    console.log(result);

    cityLoc.innerHTML = `${result.location.name}, ${result.location.region} - ${result.location.country}`

    cityTime.innerHTML = `${result.location.localtime}`

    cityTemp.innerHTML = `${result.current.temp_c}`
});