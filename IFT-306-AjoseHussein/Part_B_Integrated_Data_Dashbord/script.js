const container = document.getElementById("countryContainer");
const statusText = document.getElementById("status");
const refreshBtn = document.getElementById("refreshBtn");

async function fetchUser() {
  statusText.textContent = "Loading data...";
  container.innerHTML = "";

  try {
    const response = await fetch("https://randomuser.me/api/");

    if (!response.ok) {
      throw new Error("Fetch failed");
    }

    const data = await response.json();
    const user = data.results[0];

    statusText.textContent = "";

    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${user.name.first} ${user.name.last}</h3>
      <p>Email: ${user.email}</p>
      <p>Country: ${user.location.country}</p>
    `;

    container.appendChild(div);

  } catch (error) {
    statusText.textContent = "Error loading data";
    console.error(error);
  }
}

refreshBtn.addEventListener("click", fetchUser);
fetchUser();