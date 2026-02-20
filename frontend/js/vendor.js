document.addEventListener("DOMContentLoaded", () => {

  const vendors = [
    {id:1, name:"DairyFresh", quality:96},
    {id:2, name:"FarmGold", quality:91},
    {id:3, name:"MilkPure", quality:88},
    {id:4, name:"CowBelle", quality:80},
    {id:5, name:"NaturalLact", quality:72}
  ];

  const table = document.getElementById("vendorTable");

  vendors.forEach((v, index) => {

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>#${index+1}</td>
      <td>${v.name}</td>
      <td>${v.quality}%</td>
    `;

    row.style.cursor = "pointer";

    row.onclick = () => {
      localStorage.setItem("selected_vendor", JSON.stringify(v));
      window.location.href = "vendor-detail.html";
    };

    table.appendChild(row);
  });

});
