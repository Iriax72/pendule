import {Vector2D} from './Vector2D.js';

const canvas = document.querySelector('#main-canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d');

const updateInterval = 50; // [ms]

const gravityAcceleration = new Vector2D(0, 9.81); // [m/s^2]

const penduleCenter = new Vector2D(canvas.width / 2, 60); // [px]
const penduleLength = 130; // [px]

let penduleAngle = -7/4 * Math.PI; // [rad]
let penduleAngularSpeed = new Vector2D(0, 0);

setInterval(() => {
    const dt = updateInterval / 1000; // [s]
    // const a = gravityAcceleration.composente(tangeante(penduleAngle));
    const a = - gravityAcceleration / penduleLength * Math.sin(penduleAngle);
    penduleAngularSpeed += a.length * dt;
    penduleAngle += penduleAngularSpeed * dt;

    const pendulePos = new Vector2D(
        penduleCenter.x + penduleLength * Math.sin(penduleAngle),
        penduleCenter.y + penduleLength * Math.cos(penduleAngle)
    )

    // draw
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    ctx.fillRect(penduleCenter.x, penduleCenter.y, 5, 5);
    ctx.fillRect(pendulePos.x, pendulePos.y, 5, 5);
    drawLine(pendulePos, penduleCenter);
}, updateInterval);

function tangeante(angle) {
    // trajectoire
    // y = -racine(penduleLength^2 - x^2)
    // y' = x/(racine(penduleLength^2 - x^2))
    const x = penduleLength * Math.cos(angle);
    const derivee = x / Math.sqrt(penduleLength**2 - x**2);
    return new Vector2D(1, derivee);
    // Prendre en compte les cas de tengeante verticale ! (Todo)
}

function drawLine(v1, v2, width=5, color='white') {
    ctx.beginPath();
    ctx.moveTo(v1.x, v1.y);
    ctx.lineTo(v2.x, v2.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
}