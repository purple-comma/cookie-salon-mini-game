class Game {

    constructor() {
        this.startScreen = document.getElementById('start-screen')
        this.gameScreen = document.getElementById('game-screen')
        this.gameEndScreen = document.getElementById('game-end-container')
        this.cookie = new Cookie(this.gameScreen, 200, 450, 100, 150, './images/cookie/cookie_optimized.png')
        this.height = 600
        this.width = 500
        this.score = 0
        this.lives = 3 
        this.gameisOver = false
        this.gameIntervalId
        this.gameLoopFrequency = Math.round(1000/ 60)

    }
    
    start () {
    this.gameScreen.style.height = `${this.height}px`;
    this.gameScreen.style.width = `${this.width}px`;
    this.startScreen.style.display = 'none';
    this.gameScreen.style.display ='block';
    console.log(this.gameScreen)
    console.log(this.cookie)
    }
}