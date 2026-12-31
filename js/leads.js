import { getLeads, deleteLead } from "./storage.js";

export function renderLeads(filter = "") {
  const tbody = document.getElementById("lead-table");
  const recent = document.getElementById("recent-leads");
  const total = document.getElementById("lead-total");

  const query = filter.toLowerCase();

  const leads = getLeads().filter(lead =>
    [
      lead.business,
      lead.category,
      lead.area,
      lead.phone,
      lead.email
    ].join(" ").toLowerCase().includes(query)
  );

  tbody.innerHTML = "";

  leads.forEach(lead => {
    const tr = document.createElement("tr");

    const values = [
      lead.business,
      lead.category,
      lead.area,
      lead.phone,
      lead.website,
      lead.status
    ];

    values.forEach(value => {
      const td = document.createElement("td");
      td.textContent = value || "—";
      tr.appendChild(td);
    });

    const action = document.createElement("td");
    const btn = document.createElement("button");
    btn.className = "delete-btn";
    btn.textContent = "Delete";

    btn.addEventListener("click", () => {
      if (confirm("इस लीड को डिलीट करना चाहते हैं?")) {
        deleteLead(lead.id);
        renderLeads(document.getElementById("lead-filter").value);
      }
    });

    action.appendChild(btn);
    tr.appendChild(action);
    tbody.appendChild(tr);
  });

  total.textContent = leads.length + " leads";

  recent.innerHTML = "";
  getLeads().slice(0, 5).forEach(lead => {
    const item = document.createElement("p");
    item.textContent = `${lead.business} · ${lead.area || "Area not added"} · ${lead.status}`;
    recent.appendChild(item);
  });

  if (!leads.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 7;
    td.textContent = "अभी कोई लीड नहीं मिली।";
    tr.appendChild(td);
    tbody.appendChild(tr);
  }
}
