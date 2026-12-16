class Cookie {
    constructor (gameScreen, left, top, width, height, imageSource) {
        this.gameScreen = gameScreen
        this.left = left
        this.top = top
        this.width = width 
        this.height = height 
        this.directionX = 0
        this.directionY = 0
        this.element = document.createElement('img')
        this.element.src = imageSource
        this.element.style.position = 'absolute'
        this.element.style.width = `${this.width}px`
        this.element.style.height = `${this.height}px`
        this.element.style.top = `${this.top}px`
        this.element.style.left = `${this.left}px`
        this.gameScreen.appendChild(this.element)
        this.radius = this.element.width / 2 //since it is a circle, it will be equal number on both width and height
    }
    move (){
        //updates position based on new key pressed elements in the handle key down -> script.js 
        this.left += this.directionX;
        this.top += this.directionY;
        this.updatePosition()

        if (this.left <= 10) {
           this.left = 10;
       }
       if (this.left > this.gameScreen.offsetWidth - this.width - 10) {
        this.left = this.gameScreen.offsetWidth - this.width -10;
       }

    }
    updatePosition() {
        this.element.style.left = `${this.left}px`
       // this.element.style.top = `${this.top}px`
    }

    didCollide(obstacle) {
        const playerRect = this.element.getBoundingClientRect()
        const obsRect = obstacle.element.getBoundingClientRect()
        this.radius = playerRect.width / 2;
        const playerCenterX = playerRect.left + this.radius;
        const playerCenterY = playerRect.top + this.radius;
        let closeObsX = playerCenterX;
        let closeObsY = playerCenterY;

        if (obsRect.left > playerCenterX) {
            closeObsX = obsRect.left;
        }
        else if (obsRect.right < playerCenterX){
            closeObsX = obsRect.right;
        }
        if (obsRect.top > playerCenterY) {
            closeObsY = obsRect.top;
        }
        else if (obsRect.bottom < playerCenterY) {
            closeObsY = obsRect.bottom;
        }

        const distanceX = playerCenterX - closeObsX;
        const distanceY = playerCenterY - closeObsY;
        if (distanceX ** 2 + distanceY ** 2 <= this.radius ** 2 - 2000) {
            return true;
        }
        else {
            return false;
        }
    }
}