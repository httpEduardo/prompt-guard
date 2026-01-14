"use strict";
const report = document.getElementById("report");
const scanButton = document.getElementById("scanButton");
function renderReport(data) {
    report.innerHTML = "";
    const summary = document.createElement("div");
    summary.className = "report-card";
    summary.textContent = `Risk: ${data.risk} | Score: ${data.score}`;
    report.appendChild(summary);
    if (!data.hits.length) {
        const empty = document.createElement("div");
        empty.className = "report-card";
        empty.textContent = "No risky phrases detected.";
        report.appendChild(empty);
        return;
    }
    data.hits.forEach((hit) => {
        const card = document.createElement("div");
        card.className = "report-card";
        card.textContent = `${hit.phrase} (weight ${hit.weight})`;
        report.appendChild(card);
    });
}
scanButton.addEventListener("click", () => {
    const text = document.getElementById("textInput").value;
    fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
    })
        .then((res) => res.json())
        .then((data) => renderReport(data));
});
