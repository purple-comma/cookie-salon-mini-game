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
    }
}