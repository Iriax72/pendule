export class Vector2D {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    add(v) {
        return new Vector2D(this.x + v.x, this.y + v.y);
    }

    scale(s) {
        return new Vector2D(this.x * s, this.y * s);
    }

    angle() {
        return Math.arctan(this.y / this.x);
    }
    
    length() {
        return Math.sqrt(this.x**2 + this.y**2);
    }

    composente(axe) {
        const axeAngle = Math.arctan(axe.y / axe.x);
        const angleTot = axeAngle - this.angle();
        const composenteLength = cos(angleTot) * this.length();
        return axe.normalize().scale(composenteLength);
    }

    normalize() {
        return this.scale(1/this.length);
    }
}