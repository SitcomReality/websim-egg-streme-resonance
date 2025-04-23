export default class Vector2D {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }
    
    // Get the magnitude (length) of the vector
    magnitude() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    
    // Normalize the vector (make it unit length)
    normalize() {
        const mag = this.magnitude();
        if (mag > 0) {
            this.x /= mag;
            this.y /= mag;
        }
        return this;
    }
    
    // Set vector to specific magnitude
    setMagnitude(mag) {
        this.normalize();
        this.x *= mag;
        this.y *= mag;
        return this;
    }
    
    // Add another vector
    add(vector) {
        return new Vector2D(this.x + vector.x, this.y + vector.y);
    }
    
    // Subtract another vector
    subtract(vector) {
        return new Vector2D(this.x - vector.x, this.y - vector.y);
    }
    
    // Multiply by scalar
    multiply(scalar) {
        return new Vector2D(this.x * scalar, this.y * scalar);
    }
    
    // Divide by scalar
    divide(scalar) {
        if (scalar === 0) return new Vector2D(0, 0);
        return new Vector2D(this.x / scalar, this.y / scalar);
    }
    
    // Dot product with another vector
    dot(vector) {
        return this.x * vector.x + this.y * vector.y;
    }
    
    // Distance to another point/vector
    distance(vector) {
        const dx = this.x - vector.x;
        const dy = this.y - vector.y;
        return Math.sqrt(dx * dx + dy * dy);
    }
    
    // Copy vector
    copy() {
        return new Vector2D(this.x, this.y);
    }
    
    // Set x and y components
    set(x, y) {
        this.x = x;
        this.y = y;
        return this;
    }
    
    // Set from angle and magnitude
    fromAngle(angle, magnitude = 1) {
        this.x = Math.cos(angle) * magnitude;
        this.y = Math.sin(angle) * magnitude;
        return this;
    }
    
    // Get angle of vector
    angle() {
        return Math.atan2(this.y, this.x);
    }
    
    // Limit magnitude to max value
    limit(max) {
        if (this.magnitude() > max) {
            this.normalize();
            this.x *= max;
            this.y *= max;
        }
        return this;
    }
}

