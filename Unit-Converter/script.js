const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")
const convertBtn = document.getElementById("convertbutton")

let inputEl = document.getElementById("inputValue")
let units = {
    meter: 3.281,
    liter: 0.264,
    kilogram: 2.204
}

convertBtn.addEventListener("click", function(){
  let value = Number(inputEl.value) || 0
    lengthEl.textContent = `${value} meters = ${(value * units.meter).toFixed(3)} feet | ${value} feet = ${(value / units.meter).toFixed(3)} meters`
    volumeEl.textContent = `${value} liters = ${(value * units.liter).toFixed(3)} gallons | ${value} gallons = ${(value / units.liter).toFixed(3)} liters`
    massEl.textContent = `${value} kilograms = ${(value * units.kilogram).toFixed(3)} pounds | ${value} pounds = ${(value / units.kilogram).toFixed(3)} kilograms`
})