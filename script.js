const API="cb84da30ddf6b1c222ca68c23da72768"
async function get()
{
    const city=document.getElementById('city').value;
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API}&units=metric`;
    if(city=="")
    {
        document.getElementsByClassName('res')[0].innerText="Enter the city first";
        return;
    }
    try{
        const res=await fetch(url);
        const data=await res.json();
        document.getElementsByClassName('res')[0].innerHTML=`<h1>${data.name}</h1><p><b>Temperature:</b>${data.main.temp}</p><p><b>Country:</b>${data.sys.country}</p><p><b>Description:</b>${data.weather[0].description}</p>`;
    }
    catch(err)
    {
        document.getElementsByClassName('res')[0].innerText="City not found";
    }
}