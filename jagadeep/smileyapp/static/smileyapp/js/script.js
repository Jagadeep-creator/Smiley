
window.onload = function () {
    const canvas = document.getElementById("smileyCanvas");
    const ctx = canvas.getContext("2d");

    // Face
    ctx.beginPath();
    ctx.arc(250, 250, 180, 0, Math.PI * 2);
    ctx.fillStyle = "#FFD700";
    ctx.fill();
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 5;
    ctx.stroke();

    // Left eye
    ctx.beginPath();
    ctx.arc(185, 190, 18, 0, Math.PI * 2);
    ctx.fillStyle = "black";
    ctx.fill();

    // Right eye
    ctx.beginPath();
    ctx.arc(315, 190, 18, 0, Math.PI * 2);
    ctx.fill();

    // Nose
    ctx.beginPath();
    ctx.arc(250, 250, 12, 0, Math.PI * 2);
    ctx.fillStyle = "#FF8C00";
    ctx.fill();

    // Smiling mouth
    ctx.beginPath();
    ctx.arc(250, 250, 100, 0.2, Math.PI - 0.2);
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.stroke();
};
