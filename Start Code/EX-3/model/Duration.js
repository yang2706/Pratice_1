

//  TODO - Copy from exercice 1
export class Duration {
  constructor(minutes, seconds) {
    // normalize seconds → minutes
    this.minutes = minutes + Math.floor(seconds / 60);
    this.seconds = seconds % 60;
  }

  add(other) {
    return new Duration(
      this.minutes + other.minutes,
      this.seconds + other.seconds
    );
  }

  toString() {
    return `${this.minutes}m ${this.seconds}s`;
  }
}
