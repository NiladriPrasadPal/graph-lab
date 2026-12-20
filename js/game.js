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

function drawGraph() {
    ctx.clearRect(0, 0, width, height);

    drawGrid();
    drawAxes();
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();