class Game {

    constructor() {
        this.startScreen = document.getElementById('start-screen')
        this.gameScreen = document.getElementById('game-screen')
        this.gameEndScreen = document.getElementById('game-end-container')
        this.gameWinScreen = document.getElementById('win-game')
        this.cookie = new Cookie(this.gameScreen, 200, 450, 150, 150, './images/cookie/cookie_optimized.png')
        this.height = 600
        this.width = 800
        this.obstacles = []
        this.score = 0
        this.lives = 3 
        this.gameisOver = false
        this.gameIntervalId = 0;
        this.gameLoopFrequency = Math.round(1000/ 60)

    }
    
    start () {
    this.gameScreen.style.height = `${this.height}px`;
    this.gameScreen.style.width = `${this.width}px`;
    this.startScreen.style.display = 'none';
    this.gameScreen.style.display ='block';
    this.updateLives()
    console.log(this.gameScreen)
    console.log(this.cookie)
    
    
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

    update() {
        //this.cookie.move();
        
        
        if (Math.random() > 0.98 && this.obstacles.length < 5) {
        this.obstacles.push(new Obstacle(this.gameScreen));
        
        }
        
        for (let i = 0; i < this.obstacles.length ; i++){
           const obstacle = this.obstacles[i];
           obstacle.move()

         if (this.cookie.didCollide(obstacle)) {
            obstacle.element.remove();
            this.lives --;
            this.updateLives();
            console.log(`${this.lives} remaining!`)
            } 
         else if (this.lives === 0){
            this.endGame()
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
            this.gameEndScreen.style.display = 'block'
            if (this.lives === 0) {
                
            }
    }
}