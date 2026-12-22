// Placeholder: replace for Azure Function URL (step 9)
const API_URL = "https://YOUR-FUNCTION-APP.azurewebsites.net/api/visitor-count";

async function updateVisitorCount() {
  const el = document.getElementById("visitor-count");
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    el.textContent = data.count;
  } catch (err) {
    console.error("Could not load visitor count:", err);
    el.textContent = "—";
  }
}

updateVisitorCount();
