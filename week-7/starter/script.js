"use strict";

const chefs = [
  { name: "Chef A", specialty: "Italian cuisine", location: "New York" },
  { name: "Chef B", specialty: "French cuisine", location: "Paris" },
  { name: "Chef C", specialty: "Japanese cuisine", location: "Tokyo" }
];

//first difference
// This variable is shared by all three chef requests and gets replaced each time a new chef is retrieved.
let currentChef = null;

function retrieveChef(index, delay) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(chefs[index]), delay);
  });
}

async function displayChefs() {
  const delays = [600, 900, 1200];

//second difference
// The await makes each request wait for the previous one to finish instead of retrieving all three chefs at the same time.
// This is the cause for the visual difference in the loading of the chefs on the site.

  for (let i = 0; i < chefs.length; i++) {
    try {
      currentChef = await retrieveChef(i, delays[i]);

      const el = document.getElementById(`chef${i + 1}`);

      if (el) {
        el.innerHTML = `
          <h2>${currentChef.name}</h2>
          <p>Specialty: ${currentChef.specialty}</p>
          <p>Location: ${currentChef.location}</p>
        `;
      }
    } catch (error) {
      console.error(`Failed to retrieve chef ${i + 1}:`, error);
    }
  }
}

displayChefs();