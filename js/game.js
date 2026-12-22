const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

let width;
let height;

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.setTransform(
        window.devicePixelRatio, 0, 
        0, window.devicePixelRatio,
        0, 0
    );

    drawGraph();
}


function drawGrid() {
    const spacing = 40;
    ctx.strokeStyle = "rgba(235, 235, 225, 0.09)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }

    for (let y = 0; y <= height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }
}

function drawAxes() {
    const centerX = width / 2;
    const centerY = height / 2;

    ctx.strokeStyle = "rgba(242, 242, 238, 0.65)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();
}

function drawTicks() {
    const spacing = 40;
    const centerX = width / 2;
    const centerY = height / 2;
    const tickSize = 5;

    ctx.strokeStyle = "rgba(242, 242, 238, 0.4)";
    ctx.lineWidth = 1;

    for (let x = centerX; x <= width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, centerY - tickSize);
        ctx.lineTo(x, centerY + tickSize);
        ctx.stroke();
    }

    for (let x = centerX - spacing; x >= 0; x -= spacing) {
        ctx.beginPath();
        ctx.moveTo(x, centerY - tickSize);
        ctx.lineTo(x, centerY + tickSize);
        ctx.stroke();
    }

    for (let y = centerY; y <= height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(centerX - tickSize, y);
        ctx.lineTo(centerX + tickSize, y);
        ctx.stroke();
    }

    for (let y = centerY - spacing; y >= 0; y -= spacing) {
        ctx.beginPath();
        ctx.moveTo(centerX - tickSize, y);
        ctx.lineTo(centerX + tickSize, y);
        ctx.stroke();
    }
}

function drawLabels() {
    const spacing = 40;
    const centerX = width / 2;
    const centerY = height / 2;
    ctx.fillStyle = "rgba(242, 242, 238, 0.55)";
    ctx.font = "10px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    for (let x = centerX + spacing; x <= width; x += spacing) {
        const value = Math.round((x - centerX) / spacing);
        ctx.fillText(value, x, centerY + 10);
    }

    for (let x = centerX - spacing; x >= 0; x -= spacing) {
        const value = Math.round((x - centerX) / spacing);
        ctx.fillText(value, x, centerY + 10);
    }

    ctx.textAlign = "right";
    ctx.textBaseline = "middle";

    for (let y = centerY - spacing; y <= height; y += spacing) {
        const value = Math.round((centerY - y) / spacing);
        ctx.fillText(value, centerX - 10, y);
    }

    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText("0", centerX - 9, centerY + 10);
}

function drawGraph() {
    ctx.clearRect(0, 0, width, height);

    drawGrid();
    drawAxes();
    drawTicks();
    drawLabels();
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();