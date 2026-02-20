document.addEventListener("DOMContentLoaded", async () => {
  requireAuth();

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const response = await fetch(`${API_BASE}/dashboard/vendor/${id}`, {
    headers: getAuthHeaders()
  });

  const data = await response.json();

  document.getElementById("vendorName").innerText = data.name;
  document.getElementById("vendorQuality").innerText = data.avg_quality + "%";
});
