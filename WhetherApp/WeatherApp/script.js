function fetchData ()
{
    const inp = document.getElementById('inp')
    fetch(
        `https://api.weatherapi.com/v1/current.json?key=be96115c8a3b4ab7b2655227252807&q=${inp.value}`
    )
        .then((res) => res.json())
        .then((data) => displayData(data))
        .catch((err) => console.log(err))
}
document.getElementById('btn').addEventListener('click', fetchData)
function displayData (data)
{
    const temp = document.createElement('h2');
    temp.innerHTML = data.current.temp_c+"<sup>o</sup>C"
    const icon = document.createElement('img');
    icon.src = data.current.condition.icon;
    icon.alt = data.current.condition.text;
    const msg = document.createElement('p');
    msg.textContent = data.current.condition.text
    document.getElementById("main").append(icon,msg,temp)
}

