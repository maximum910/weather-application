const container = document.querySelector(".container");
const search = document.querySelector(".search-box button");
const weatherbox = document.querySelector(".weather-box");
const weatherdetails = document.querySelector(".weather-details");
const error404 = document.querySelector(".not-found")

search.addEventListener('click', ()=>{
    const city = document.querySelector(".search-box input").value;

    if(city == ''){
        return;
    }
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=ca018df54353f065aaed7d802825b8be`)
    .then(res=>res.json()).then(json =>{

        if(json.cod == '404'){
            container.style.height = '400px';
            weatherbox.classList.remove('active');
            weatherdetails.classList.remove('active');
            error404.classList.add('active');
            return
        }
            container.style.height = '555px';
            weatherbox.classList.add('active');
            weatherdetails.classList.add('active');
            error404.classList.remove('active');

        const image = document.querySelector('.weather-box img')
        const temperature = document.querySelector('.weather-box .temperature')
        const description = document.querySelector('.weather-box .description')
        const humidity = document.querySelector('.weather-details .humidity span')
        const wind = document.querySelector('.weather-details .wind span')
        const video = document.getElementById("bg-video");
        
        switch(json.weather[0].main){
            case 'Clear':
                image.src = './clear.png';
                video.src = './sun2.mp4';
                break;
            case 'Rain':
                image.src = './rain.png';
                video.src = './rain1.mp4';
                break;
            case 'Snow':
                image.src = './snow.png';
                video.src = './sun.mp4';
                break;
            case 'Clouds':
                image.src = './cloud.png';
                video.src = './cloud1.mp4';
                break;
            case 'Mist':
                image.src = './mist.png';
                video.src = './sun1.mp4';
                break;
            case 'HSaze':
                image.src = './mist.png';
                video.src = './rain.mp4';
                break;

            default:
                image.src = './cloud.png';
                video.src = './cloud.mp4';
                break ;  
        }
        video.load();
        video.play();

        temperature.innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`;
        description.innerHTML = `${json.weather[0].description}`;
        humidity.innerHTML = `${json.main.humidity}%`;
        wind.innerHTML = `${parseInt(json.wind.speed)}Km/h`;
        
    });
});
    


