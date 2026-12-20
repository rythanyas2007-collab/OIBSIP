
function convertTemperature() {

    // Get the entered temperature
    let temp = Number(document.getElementById("temperature").value);

    // Get selected unit
    let unit = document.getElementById("unit").value;

    // Get error message area
    let error = document.getElementById("error");

    // Check empty input
    if (document.getElementById("temperature").value.trim() === "") {
        error.innerHTML = "Please enter a temperature!";
        return;
    }

    // Check valid temperature
    if (!Number.isFinite(temp)) {
        error.innerHTML = "Please enter a valid number!";
        return;
    }

    // Convert input into Celsius first
    let celsius;

    if (unit === "C") {
        celsius = temp;
    }
    else if (unit === "F") {
        celsius = (temp - 32) * 5 / 9;
    }
    else {
        celsius = temp - 273.15;
    }

    // Check absolute zero
    if (celsius < -273.15) {
        error.innerHTML = "Temperature cannot be below absolute zero!";
        return;
    }

    // Calculate other temperatures
    let fahrenheit = (celsius * 9 / 5) + 32;

    let kelvin = celsius + 273.15;

    // Clear error message
    error.innerHTML = "";

    // Display results
    document.getElementById("celsius").innerHTML =
        "Celsius: " + celsius.toFixed(2) + " °C";

    document.getElementById("fahrenheit").innerHTML =
        "Fahrenheit: " + fahrenheit.toFixed(2) + " °F";

    document.getElementById("kelvin").innerHTML =
        "Kelvin: " + kelvin.toFixed(2) + " K";
}
