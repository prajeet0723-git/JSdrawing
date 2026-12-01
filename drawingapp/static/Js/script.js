
const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

const shapeSelect = document.getElementById("shape");

let drawing = false;
let startX, startY;

canvas.addEventListener("mousedown", function(event) {
    drawing = true;
    startX = event.offsetX;
    startY = event.offsetY;
});

canvas.addEventListener("mouseup", function(event) {
    if (!drawing) return;

    let endX = event.offsetX;
    let endY = event.offsetY;

    let selectedShape = shapeSelect.value;

    ctx.beginPath();

    if (selectedShape === "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
    }

    else if (selectedShape === "rectangle") {
        ctx.strokeRect(
            startX,
            startY,
            endX - startX,
            endY - startY
        );
    }

    else if (selectedShape === "circle") {
        let radius = Math.sqrt(
            Math.pow(endX - startX, 2) +
            Math.pow(endY - startY, 2)
        );

        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawing = false;
});
