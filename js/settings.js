import { clearLeads } from "./storage.js";

export function setupSettings() {
  document.getElementById("clear-data").addEventListener("click", () => {
    const confirmed = confirm(
      "सभी सेव लीड हमेशा के लिए डिलीट हो जाएँगी। क्या जारी रखें?"
    );

    if (!confirmed) return;

    clearLeads();
    alert("सभी लीड डिलीट कर दी गई हैं।");
    window.location.reload();
  });
}
