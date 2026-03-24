// =========================
// Part 1: Get Elements from the Page
// =========================
let searchBtn = document.getElementById("search-btn");
let countryInp = document.getElementById("country-inp");
let result = document.getElementById("result");

// =========================
// Part 2: Handle Button Click
// =========================
searchBtn.addEventListener("click", () => {
  let countryName = countryInp.value.trim();

  // Check if input is empty
  if (countryName === "") {
    result.innerHTML = `<h3>Please enter a country name.</h3>`;
    return; // stop function if empty
  }

  // =========================
  // Part 3: Build API URL and Fetch Data
  // =========================
  let finalurl = `https://restcountries.com/v3.1/name/${countryName}?fullText=true`;

  fetch(finalurl)
    .then((response) => response.json())
    .then((data) => {
      // =========================
      // Part 4: Process and Organize Country Data
      // =========================
      let currency = Object.values(data[0].currencies)[0].name + ` (${Object.values(data[0].currencies)[0].symbol})`;
      let languages = Object.values(data[0].languages).join(", ");

      // =========================
      // Part 5: Display the Result on the Page
      // =========================
      result.innerHTML = `
        <img src="${data[0].flags.svg}" class="flag-img" />
        <h2>${data[0].name.common}</h2>

        <div class="wrapper">
          <div class="data-wrapper">
            <h4>Capital:</h4>
            <span>${data[0].capital[0]}</span>
          </div>
        </div>

        <div class="wrapper">
          <div class="data-wrapper">
            <h4>Continent:</h4>
            <span>${data[0].region}</span>
          </div>
        </div>

        <div class="wrapper">
          <div class="data-wrapper">
            <h4>Population:</h4>
            <span>${data[0].population}</span>
          </div>
        </div>

        <div class="wrapper">
          <div class="data-wrapper">
            <h4>Currency:</h4>
            <span>${currency}</span>
          </div>
        </div>

        <div class="wrapper">
          <div class="data-wrapper">
            <h4>Common Languages:</h4>
            <span>${languages}</span>
          </div>
        </div>
      `;
    })
    // =========================
    // Part 6: Handle Errors Gracefully
    // =========================
    .catch((error) => {
      console.error(error); // Show error in the console
      result.innerHTML = `<h3>Please enter a valid country name.</h3>`;
    });
});