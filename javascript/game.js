class Game {

    constructor() {
        this.startScreen = document.getElementById('start-screen')
        this.gameScreen = document.getElementById('game-screen')
        this.gameEndScreen = document.getElementById('game-end-container')
        this.gameWinScreen = document.getElementById('win-game')
        this.cookie = new Cookie(this.gameScreen, 200, 500, 150, 150, './images/cookie/cookie_optimized.png')
        this.height = 700
        this.width = 1000
        this.obstacles = []
        this.score = 0
        this.lives = 3 
        this.gameisOver = false
        this.gameIntervalId = 0;
        this.gameLoopFrequency = Math.round(1000/ 60)
    //    this.recipe = obstacle.imageObs.filter(item => item.name !== 'obstacle');
        this.recipe = [{ 
          name1:'candy',
          name2: 'candycane',
          name3: 'candyhearts'}, 
          {
          name1:'frosting',
          name2: 'pinkfrosting',
          name3: 'candycane'
          }]
        this.recipeCard = document.getElementById('recipe-card')
       // this.recipeImage = document.createElement('img')
    }
    
    
    start () {
    this.gameScreen.style.height = `${this.height}px`;
    this.gameScreen.style.width = `${this.width}px`;
    this.startScreen.style.display = 'none';
    this.gameScreen.style.display ='flex';
    this.updateLives()
    this.showRecipe()
    this.loadRiveDecor()
    // console.log(this.gameScreen)
    // console.log(this.cookie)
    // console.log(this.recipe)
    
    
//  setting Interval, and calling gameLoop to run until gameEndScreen is true and we clearInterval. this.update() should update the visuals of the game every second?
    this.gameIntervalId = setInterval(() => {
            this.gameLoop()
            
        }, this.gameLoopFrequency)
    }

    gameLoop() {
        this.update()
        if (this.gameisOver) {
            clearInterval(this.gameIntervalId);
        }
      
    }
    showRecipe() {
        this.recipeCard.replaceChildren();

        const ingredients = Object.values(this.recipe[0]);
        for (let i=0; i < ingredients.length ; i++) {
          // const ingredient = ingredients[i];
           const recipeImage = document.createElement('img');
            recipeImage.src = `./images/decorations/${ingredients[i]}.png`;
            this.recipeCard.appendChild(recipeImage);
   
        }
    }

    update() {
        //this.cookie.move();
        this.updateRivePosition();
        
        if (Math.random() > 0.98 && this.obstacles.length < 20) {
        this.obstacles.push(new Obstacle(this.gameScreen));
        
        }
    

        
        for (let i = 0; i < this.obstacles.length ; i++){
           const obstacle = this.obstacles[i];
           obstacle.move()
          

         if (this.cookie.didCollide(obstacle)) {
            console.log(Object.values(this.recipe[0]))
            console.log(obstacle)
            obstacle.element.remove();

            if(obstacle.element.alt === 'obstacle'){
            this.lives --;
            this.updateLives();
            console.log(`${this.lives} remaining!`)

            } 
            else if (Object.values(this.recipe[0]).includes(obstacle.element.alt)){
            console.log("recipe match!")
            
            // const index = Object.values(this.recipe[0]).indexOf(obstacle.element.alt);
            // const nameOfKey = Object.keys(this.recipe) 
            
            // const currentRecipe = this.recipe[0].nameOfKey;
        
            this.recipe[0] = Object.fromEntries(Object.entries(this.recipe[0]).filter(([key, value]) => value !== obstacle.element.alt))
            console.log("after objects.ffrom", this.recipe[0]);
            if (obstacle.element.alt === "candy") {
                this.cookieRive.viewModelInstance.boolean('isCandyCatched').value = true;
                }
            if (obstacle.element.alt === "candycane") {
                this.cookieRive.viewModelInstance.boolean('isCandycaneCatched').value = true;
                }
            if (obstacle.element.alt === "candyhearts"){
                this.cookieRive.viewModelInstance.boolean('isCandyheartsCatched').value = true;
            }
            this.showRecipe();
            

          }
      } 
         else if (this.lives === 0 || Object.values(this.recipe[0]).length === 0){
           
            setTimeout(() => {this.endGame();}, 1500);

         }
        
        }
    }
    updateLives () {
        const heartImage = document.getElementById('life-remaining')
        heartImage.replaceChildren()
       for(let i=0; i < this.lives; i++ ){
           const heartImg = document.createElement('img')
           heartImg.src = "./images/assets/heart-icon.png"
           heartImage.appendChild(heartImg)
        }
        

    }

    endGame() {

            this.obstacles.forEach (obstacle => obstacle.element.remove());
            this.gameisOver = true;
            this.gameScreen.style.display = 'none';
            if (this.lives === 0) {
                
                this.gameEndScreen.style.display = 'block'
            }
            else if(Object.values(this.recipe[0]).length === 0){
                this.gameWinScreen.style.display = 'block'
            }
    }

    //testing rive file
    loadRiveDecor () {
        this.riveCanvas = document.createElement('canvas')

        this.riveCanvas.width = 150;
        this.riveCanvas.height = 150;
        this.riveCanvas.style.width = '150px';
        this.riveCanvas.style.height = '150px';
     //   this.riveCanvas.style.border = '2px solid red';

        this.riveCanvas.style.position ='absolute';
        this.riveCanvas.style.pointerEvents = 'none';
        this.riveCanvas.style.zIndex = '10';

        this.gameScreen.appendChild(this.riveCanvas);
        this.updateRivePosition()

        this.cookieRive = new rive.Rive({
          src: './images/cookie/decortest2.riv',
          canvas: this.riveCanvas,
          artboard: 'Artboard 1',
          autoplay: true,
          stateMachine: 'CookieMachine',
          autoBind: true,

    onLoad: () => {
        this.cookieRive.resizeDrawingSurfaceToCanvas();

       // this.candyCaught = this.cookieRive.viewModelInstance.boolean('isCandyCatched');
        //console.log("Rive is ready!");
    }
});
    }
    updateRivePosition() {
    this.riveCanvas.style.left = `${this.cookie.left}px`;
    this.riveCanvas.style.top = `${this.cookie.top}px`;
}
}