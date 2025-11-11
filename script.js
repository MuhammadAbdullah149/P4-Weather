let input = document.getElementById("input")
// input.addEventListener("click", clear)

let url = `https://api.weatherapi.com/v1/current.json?key=5400c0e14740429c83c164347250509&q=&aqi=yes`

const body = document.querySelector("body")
const cityname = document.querySelector(".local");
const condlogo = document.querySelector(".logo");
const cond = document.querySelector(".condition");
const temp = document.querySelector(".temp");
const feel = document.querySelector(".feel");
const humidity = document.querySelector(".hum");
const btn = document.getElementById("searchbtn");

btn.addEventListener("click", show);
// function clear() {
//       location.reload()
// }
function show() {
      input = document.getElementById("input").value.trim();
      url = `https://api.weatherapi.com/v1/current.json?key=5400c0e14740429c83c164347250509&q=${input}&aqi=yes`
      const xhr = new XMLHttpRequest();
      xhr.open("GET", url);
      xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                  getinfo(xhr);
            }
      };
      xhr.send();
}

function getinfo(xhr) {
      const data = JSON.parse(xhr.responseText);

      cityname.innerHTML = data.location.name;
      cond.innerHTML = data.current.condition.text;
      temp.innerHTML = data.current.temp_c + "°C";
      feel.innerHTML = "Feels Like: " + data.current.feelslike_c + "°C";
      humidity.innerHTML = "humidity: " + data.current.humidity + "%";

      body.className = "";
      condlogo.className = "logo";
      
      if (cond.innerHTML == "Partly Cloudy") {
            body.classList.add("clear")
            condlogo.classList.add("clearlogo")
      }
      else if (cond.innerHTML == "Sunny") {
            body.classList.add("sunny")
            condlogo.classList.add("sunnylogo")

      }
      else if (cond.innerHTML == "Moderate or heavy rain with thunder") {
            body.classList.add("rainy")
            condlogo.classList.add("rainylogo")
      }
      else if (cond.innerHTML == "Light rain shower" || "Patchy rain nearby") {
            body.classList.add("clowdy")
            condlogo.classList.add("clowdylogo")
      }

}