// import {Vector2D} from './Vector2D.js';
const canvas = document.querySelector('#main-canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d');

const updateInterval = 50; // [ms]

const gravityAcceleration = 9.81; // [m/s^2]

const penduleCenter = {x: canvas.width / 2, y: 60}; // [px]
const penduleLength = 130; // [px]

let penduleAngle = -7/4 * Math.PI; // [rad]
let penduleAngularSpeed = 0;

setInterval(() => {
    const dt = updateInterval / 1000; // [s]
    const a = - gravityAcceleration / penduleLength * Math.sin(penduleAngle);
    penduleAngularSpeed += a * dt;
    penduleAngle += penduleAngularSpeed * dt;

    const pendulePos = {
        x: penduleCenter.x + penduleLength * Math.sin(penduleAngle),
        y: penduleCenter.y + penduleLength * Math.cos(penduleAngle)
    };

    // draw
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    ctx.arc(penduleCenter.x, penduleCenter.y, 5, 0, 2*Math.PI);
    ctx.arc(pendulePos.x, pendulePos.y, 15, 0, 2*Math.PI);
    drawLine(pendulePos, penduleCenter);
}, updateInterval);

function drawLine(p1, p2, width=2, color='white') {
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
}