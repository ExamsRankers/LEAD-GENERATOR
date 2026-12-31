import { getLeads, saveLeads } from "./storage.js";

const columns = [
  "business", "category", "area", "phone",
  "website", "email", "status", "notes"
];

function csvCell(value) {
  return '"' + String(value ?? "").replace(/"/g, '""') + '"';
}

export function exportCSV() {
  const leads = getLeads();

  if (!leads.length) {
    alert("Export करने के लिए कोई लीड नहीं है।");
    return;
  }

  const rows = [
    columns,
    ...leads.map(lead => columns.map(key => lead[key] || ""))
  ];

  const csv = "\uFEFF" + rows
    .map(row => row.map(csvCell).join(","))
    .join("\r\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "AK-PRIME-LEADS.csv";
  a.click();

  URL.revokeObjectURL(url);
}

function parseCSV(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (char === '"' && quoted && text[i + 1] === '"') {
      cell += '"';
      i++;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      if (row.some(v => v.trim())) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  row.push(cell);
  if (row.some(v => v.trim())) rows.push(row);

  return rows;
}

export async function importCSV(file) {
  const text = (await file.text()).replace(/^\uFEFF/, "");
  const rows = parseCSV(text);

  if (rows.length < 2) {
    alert("CSV में लीड डेटा नहीं मिला।");
    return;
  }

  const headers = rows[0].map(h => h.trim().toLowerCase());
  const index = key => headers.indexOf(key);

  if (index("business") === -1) {
    alert("CSV में business नाम का कॉलम होना चाहिए।");
    return;
  }

  const existing = getLeads();
  let added = 0;

  rows.slice(1).forEach(row => {
    const value = key => {
      const i = index(key);
      return i >= 0 ? (row[i] || "").trim() : "";
    };

    const business = value("business");
    const area = value("area");

    if (!business) return;

    const duplicate = existing.some(item =>
      item.business.toLowerCase() === business.toLowerCase() &&
      (item.area || "").toLowerCase() === area.toLowerCase()
    );

    if (duplicate) return;

    existing.push({
      id: Date.now().toString() + "-" + added,
      business,
      category: value("category"),
      area,
      phone: value("phone"),
      website: value("website"),
      email: value("email"),
      status: value("status") || "New",
      notes: value("notes"),
      createdAt: new Date().toISOString()
    });

    added++;
  });

  saveLeads(existing);
  alert(added + " नई लीड Import हुईं।");
}
