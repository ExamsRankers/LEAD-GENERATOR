const KEY = "ak_prime_lead_generator_v1";

export function getLeads() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function saveLeads(leads) {
  localStorage.setItem(KEY, JSON.stringify(leads));
}

export function addLead(lead) {
  const leads = getLeads();

  const duplicate = leads.some(item =>
    item.business.toLowerCase() === lead.business.toLowerCase() &&
    item.area.toLowerCase() === lead.area.toLowerCase()
  );

  if (duplicate) {
    return { success: false, message: "यह बिजनेस पहले से मौजूद है।" };
  }

  leads.unshift({
    ...lead,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  });

  saveLeads(leads);
  return { success: true };
}

export function deleteLead(id) {
  saveLeads(getLeads().filter(lead => lead.id !== id));
}

export function clearLeads() {
  localStorage.removeItem(KEY);
}
