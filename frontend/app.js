const cpuCtx = document.getElementById('cpuChart').getContext('2d');
const memoryCtx = document.getElementById('memoryChart').getContext('2d');
const diskCtx = document.getElementById('diskChart').getContext('2d');

function createChart(ctx, label) {
    return new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [label, "Remaining"],
            datasets: [{
                data: [0, 100],
                backgroundColor: ["#38bdf8", "#1e293b"]
            }]
        }
    });
}

let cpuChart = createChart(cpuCtx, "CPU");
let memoryChart = createChart(memoryCtx, "Memory");
let diskChart = createChart(diskCtx, "Disk");

async function fetchStats() {
    const res = await fetch("http://127.0.0.1:8000/stats");
    const data = await res.json();

    cpuChart.data.datasets[0].data = [data.cpu, 100 - data.cpu];
    memoryChart.data.datasets[0].data = [data.memory, 100 - data.memory];
    diskChart.data.datasets[0].data = [data.disk, 100 - data.disk];

    cpuChart.update();
    memoryChart.update();
    diskChart.update();
}

setInterval(fetchStats, 2000);