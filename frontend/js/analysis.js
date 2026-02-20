document.addEventListener("DOMContentLoaded", () => {
    const resultDiv = document.getElementById("analysisResult");

    const result = JSON.parse(localStorage.getItem("analysis_result"));

    if (!result) {
        resultDiv.innerHTML = "<h2>No analysis data found</h2>";
        return;
    }

    resultDiv.innerHTML = `
        <h2>Milk Analysis Result</h2>
        <p><strong>Vendor ID:</strong> ${result.vendor_id}</p>
        <p><strong>Quality Score:</strong> ${result.quality_score}</p>
        <p><strong>Status:</strong> ${result.status}</p>
        <p><strong>Price Per Liter:</strong> ₹${result.price_per_liter}</p>
        <p><strong>Total Amount:</strong> ₹${result.total_amount}</p>
    `;
});
