document.addEventListener("DOMContentLoaded", async () => {
  requireAuth();

  const response = await fetch(`${API_BASE}/dashboard/daily-trend`, {
    headers: getAuthHeaders()
  });

  const data = await response.json();

  new Chart(document.getElementById("dailyQualityChart"), {
    type: "line",
    data: {
      labels: data.labels,
      datasets: [{
        label: "Quality",
        data: data.values
      }]
    }
  });
});
