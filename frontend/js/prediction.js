document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("predictionForm");

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        // Get input values
        const vendor_id = parseInt(document.getElementById("vendor_id").value);
        const ph = parseFloat(document.getElementById("ph").value);
        const temperature = parseFloat(document.getElementById("temperature").value);
        const weight = parseFloat(document.getElementById("weight").value);

        // Validate inputs
        if (!vendor_id || !ph || !temperature || !weight) {
            alert("Please fill all fields correctly.");
            return;
        }

        const payload = {
            vendor_id: vendor_id,
            ph: ph,
            temperature: temperature,
            weight: weight
        };

        try {

            const response = await fetch("http://127.0.0.1:8000/analyze", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("Backend Error:", errorData);
                alert("Backend error. Check console.");
                return;
            }

            const data = await response.json();

            console.log("Analysis Result:", data);

            // Save to localStorage for dashboard
            localStorage.setItem("analysisResult", JSON.stringify(data));

            // Redirect to dashboard
            window.location.href = "dashboard.html";

        } catch (error) {
            console.error("Fetch Error:", error);
            alert("Cannot connect to backend. Make sure server is running.");
        }

    });

});
