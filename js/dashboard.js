import { getLeads } from "./storage.js";

export function updateDashboard() {
  const leads = getLeads();

  document.getElementById("total-count").textContent =
    leads.length;

  document.getElementById("new-count").textContent =
    leads.filter(l => l.status === "New").length;

  document.getElementById("contacted-count").textContent =
    leads.filter(l => l.status === "Contacted").length;

  document.getElementById("converted-count").textContent =
    leads.filter(l => l.status === "Converted").length;
}
