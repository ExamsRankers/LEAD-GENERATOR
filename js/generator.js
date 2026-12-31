export function openBusinessSearch(city, category, area) {
  if (!city.trim() || !category.trim()) {
    alert("City और Business Category भरें।");
    return;
  }

  const query = [
    category + " businesses",
    area,
    city
  ].filter(Boolean).join(" ");

  const url = "https://www.google.com/search?q=" +
    encodeURIComponent(query);

  window.open(url, "_blank", "noopener,noreferrer");
}
