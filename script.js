const apiKey = "520671dd0fbbd9c4510ee372bf1d4caf";

async function obtenerClima(){

    const ciudad = document.getElementById("ciudad").value;

    if(!ciudad) return;

    const actual = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`
    );

    const data = await actual.json();

    if(data.cod != 200){
        alert("Ciudad no encontrada");
        return;
    }

    mostrarActual(data);

    const forecast = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`
    );

    const datosForecast = await forecast.json();

    mostrarPronostico(datosForecast);
}

function mostrarActual(data){

    document.getElementById("clima").classList.remove("oculto");

    document.getElementById("nombreCiudad").innerText =
        `${data.name}, ${data.sys.country}`;

    document.getElementById("temp").innerText =
        `${Math.round(data.main.temp)}°C`;

    document.getElementById("sensacion").innerText =
        `${Math.round(data.main.feels_like)}°C`;

    document.getElementById("humedad").innerText =
        `${data.main.humidity}%`;

    document.getElementById("viento").innerText =
        `${data.wind.speed} m/s`;

    document.getElementById("icono").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    generarMensaje(data);
}

function generarMensaje(data){

    const temp = data.main.temp;
    const clima = data.weather[0].main;
    let mensaje = "";

    if(clima === "Rain"){
        mensaje = "🌧️ Hay lluvia, es recomendable llevar paraguas.";
    }else if(temp <= 10){
        mensaje = "🥶 Hace mucho frío, usa un suéter o chamarra.";
    }else if(temp <= 20){
        mensaje = "🧥 El clima es fresco, un suéter ligero puede ser buena idea.";
    }else if(temp <= 30){
        mensaje = "☀️ Excelente clima para actividades al aire libre.";
    }else{
        mensaje = "🔥 Hace bastante calor, mantente hidratado.";
    }

    document.getElementById("mensaje").innerText = mensaje;
}

function mostrarPronostico(data){

    document.getElementById("tituloPronostico").classList.remove("oculto");

    const contenedor = document.getElementById("pronostico");
    contenedor.innerHTML = "";

    const dias = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    dias.slice(0,5).forEach(item => {

        const fecha = new Date(item.dt_txt);

        const card = document.createElement("div");
        card.className = "dia";

        card.innerHTML = `
            <div>
                <strong>${fecha.toLocaleDateString("es-MX", { weekday:"short" })}</strong>
                <p>${item.weather[0].description}</p>
            </div>

            <div>
                ${Math.round(item.main.temp)}°C
            </div>
        `;

        contenedor.appendChild(card);
    });
}