import { addLead } from "./storage.js";
import { renderLeads } from "./leads.js";
import { updateDashboard } from "./dashboard.js";
import { openBusinessSearch } from "./generator.js";
import { exportCSV, importCSV } from "./excel.js";
import { setupSettings } from "./settings.js";

function refresh() {
  renderLeads(document.getElementById("lead-filter").value);
  updateDashboard();
}

document.querySelectorAll(".nav-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach(b =>
      b.classList.remove("active")
    );

    document.querySelectorAll(".page").forEach(page =>
      page.classList.remove("active")
    );

    button.classList.add("active");

    const page = button.dataset.page;
    document.getElementById(page).classList.add("active");

    document.getElementById("page-title").textContent =
      button.textContent;

    refresh();
  });
});

document.getElementById("search-btn").addEventListener("click", () => {
  openBusinessSearch(
    document.getElementById("city").value,
    document.getElementById("category").value,
    document.getElementById("area").value
  );
});

document.getElementById("lead-form").addEventListener("submit", event => {
  event.preventDefault();

  const lead = {
    business: document.getElementById("business").value.trim(),
    category: document.getElementById("lead-category").value.trim(),
    area: document.getElementById("lead-area").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    website: document.getElementById("website").value.trim(),
    email: document.getElementById("email").value.trim(),
    status: document.getElementById("status").value,
    notes: document.getElementById("notes").value.trim()
  };

  const result = addLead(lead);

  if (!result.success) {
    alert(result.message);
    return;
  }

  alert("लीड सफलतापूर्वक सेव हो गई!");
  event.target.reset();
  refresh();
});

document.getElementById("lead-filter").addEventListener("input", event => {
  renderLeads(event.target.value);
});

document.getElementById("export-btn").addEventListener("click", exportCSV);
document.getElementById("export-top").addEventListener("click", exportCSV);

document.getElementById("import-btn").addEventListener("click", () => {
  document.getElementById("csv-file").click();
});

document.getElementById("csv-file").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;

  try {
    await importCSV(file);
    refresh();
  } catch (error) {
    alert("CSV पढ़ने में समस्या हुई। सही CSV फाइल चुनें।");
    console.error(error);
  }

  event.target.value = "";
});

setupSettings();
refresh();
