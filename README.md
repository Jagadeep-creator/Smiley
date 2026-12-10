# Ex07 Smiley Drawing using HTML5 Canvas
## Date:18-11-26
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM:
```
HTML : 
{% load static %}
<!DOCTYPE html>
<html lang="en">
<head>
    {% load static %}

    <link rel="stylesheet" href="{% static 'smileyapp/css/style.css' %}">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Smiley Face</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>Canvas Smiley Face</h1>
    <p>A smiley face created using HTML5 Canvas and JavaScript</p>

    <canvas id="smileyCanvas" width="500" height="500">
        Your browser does not support Canvas.
    </canvas>

    <script src="{% static 'smileyapp/js/script.js' %}"></script>
    <link rel="stylesheet" href="{% static 'smileyapp/css/style.css' %}">
</body>
</html>
css:

/* General page styling */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #dbeafe, #eff6ff);
    font-family: 'Segoe UI', Arial, sans-serif;
    color: #1e3a5f;
    padding: 25px;
}

/* Main heading */
h1 {
    font-size: 38px;
    font-weight: 700;
    margin-bottom: 12px;
    text-align: center;
    letter-spacing: 1px;
}

/* Subtitle */
p {
    font-size: 17px;
    color: #64748b;
    margin-bottom: 30px;
    text-align: center;
}

/* Canvas container */
canvas {
    display: block;
    width: 500px;
    max-width: 100%;
    height: auto;
    background: #ffffff;
    border: 3px solid #93c5fd;
    border-radius: 18px;
    box-shadow: 0 12px 30px rgba(30, 64, 175, 0.15);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

/* Hover effect */
canvas:hover {
    transform: translateY(-5px);
    box-shadow: 0 18px 35px rgba(30, 64, 175, 0.22);
}

/* Responsive design */
@media (max-width: 600px) {
    h1 {
        font-size: 28px;
    }
js:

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
```




## OUTPUT:

<img width="1435" height="780" alt="image" src="https://github.com/user-attachments/assets/4caa3d59-e45d-4427-9a64-5d67d05dc87c" />



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
