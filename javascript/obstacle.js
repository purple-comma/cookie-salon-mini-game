class Obstacle {
  constructor(gameScreen) {
    this.gameScreen = gameScreen;
    this.left = Math.floor(Math.random() * 400 + 140);
    this.top = 0;
    this.width = 50;
    this.height = 50;
    this.element = document.createElement("img");
    this.imageObs = [ "./images/obstacles/baking-tray.png",
    "./images/obstacles/charcoal.png",
    "./images/obstacles/crumbs.png",
    "./images/obstacles/mixing-bowl.png",
    "./images/obstacles/oven-mitt.png",
    "./images/obstacles/spatula.png"]
    this.imagePosition = Math.floor(Math.random() * this.imageObs.length);

    this.element.src = this.imageObs[this.imagePosition];
    this.element.style.position = "absolute";
    this.element.style.width = `${this.width}px`;
    this.element.style.height = `${this.height}px`;
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;

    this.gameScreen.appendChild(this.element);
  }

  updatePosition() {
    // Update the obstacle's position based on the properties left and top
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`; 
  }

  move() {
    // Move the obstacle down by 3px
    this.top += 3;
    // Update the obstacle's position on the screen
    this.updatePosition();
    
  }
}
