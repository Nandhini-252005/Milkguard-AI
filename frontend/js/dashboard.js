document.addEventListener("DOMContentLoaded", function () {

    const data = JSON.parse(localStorage.getItem("analysisResult"));

    if (!data) {
        alert("No analysis data found.");
        return;
    }

    const status = data.status;
    const quality = data.quality_score;
    const vendor = data.vendor_id;
    const price = data.price_per_liter;
    const total = data.total_amount;

    document.getElementById("statusText").innerText = status;
    document.getElementById("qualityScore").innerText = quality + " %";
    document.getElementById("vendorId").innerText = vendor;
    document.getElementById("pricePerLiter").innerText = "₹ " + price;
    document.getElementById("totalAmount").innerText = "₹ " + total;

    if (status === "Reject") {
        document.body.style.background = "linear-gradient(135deg,#3a0c0c,#7a0000)";
        document.getElementById("statusText").style.color = "red";
    } else {
        document.body.style.background = "linear-gradient(135deg,#0f2027,#203a43,#2c5364)";
        document.getElementById("statusText").style.color = "lime";
    }

    /* ===== QUALITY CHART ===== */
    new Chart(document.getElementById("qualityChart"), {
        type: "doughnut",
        data: {
            labels: ["Quality", "Remaining"],
            datasets: [{
                data: [quality, 100 - quality],
                backgroundColor: status === "Reject"
                    ? ["#ff4d4d", "#444"]
                    : ["#00e676", "#444"]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "70%",
            plugins: {
                legend: {
                    labels: { color: "white" }
                }
            }
        }
    });

    /* ===== PRICING CHART ===== */
    new Chart(document.getElementById("priceChart"), {
        type: "bar",
        data: {
            labels: ["Price per Liter", "Total Amount"],
            datasets: [{
                label: "₹ Value",
                data: [price, total],
                backgroundColor: ["#4dabf7", "#ffa000"]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: "white" }
                }
            },
            scales: {
                x: {
                    ticks: { color: "white" }
                },
                y: {
                    ticks: { color: "white" }
                }
            }
        }
    });

    /* ===== INSIGHTS ===== */
    if (status === "Reject") {
        document.getElementById("conditionMessage").innerText =
            "Milk quality is below acceptable standards. High spoilage risk detected.";

        document.getElementById("riskLevel").innerText =
            "Risk Level: HIGH – Immediate disposal recommended.";

        document.getElementById("recommendation").innerText =
            "Do NOT process this batch. Investigate vendor storage conditions.";
    } else {
        document.getElementById("conditionMessage").innerText =
            "Milk quality is good and within safe parameters.";

        document.getElementById("riskLevel").innerText =
            "Risk Level: LOW – Safe for processing.";

        document.getElementById("recommendation").innerText =
            "Proceed with distribution and payment to vendor.";
    }

});
