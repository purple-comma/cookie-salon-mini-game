class Obstacle {
  constructor(gameScreen) {
    this.gameScreen = gameScreen;
    this.left = Math.floor(Math.random() * 600 + 10);
    this.top = 0;
    this.width = 50;
    this.height = 50;
    this.element = document.createElement("img");
    this.imageObs = [ 
      { name: 'obstacle',img: './images/obstacles/baking-tray.png', points: 0},
      { name: 'obstacle',img: './images/obstacles/charcoal.png', points: 0},
      { name: 'obstacle',img: './images/obstacles/crumbs.png', points: 0},
      { name: 'obstacle',img: './images/obstacles/mixing-bowl.png', points: 0},
      { name: 'obstacle',img: './images/obstacles/oven-mitt.png', points: 0},
      { name: 'obstacle',img: './images/obstacles/spatula.png', point: 0},
      //decorations
      {name:'candy', img: './images/decorations/candy.png', points: 5},
      {name: 'candycane', img: './images/decorations/candycane.png', points: 50},
      {name: 'candyhearts', img: './images/decorations/candyhearts.png', points: 15},
      {name: 'frosting', img: './images/decorations/frosting.png', points: 10},
      {name: 'pinkfrostring', img: './images/decorations/pinkfrosting.png', points: 15}
    ];

    
    this.imagePosition = Math.floor(Math.random() * this.imageObs.length);
    this.element.alt = this.imageObs[this.imagePosition].name;
    this.element.src = this.imageObs[this.imagePosition].img;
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
    this.top += 2;
    // Update the obstacle's position on the screen
    this.updatePosition();
    
  }
}
