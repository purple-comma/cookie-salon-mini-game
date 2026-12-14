window.onload = function () {
    const startButton = document.getElementById("start-button");
    const restartButton = document.getElementById("restart-game-button")

    startButton.addEventListener("click", function (){
        startGame();
    });

    function startGame() {
        console.log("start game");
        game = new Game()
        game.start()
    }

    // function handleKeyDown(event){
    //     if (event.key === 'ArrowLeft') {
    //         game.cookie.directionX = -1
    //     }
    //     else if (event.key === 'ArrowRight') {
    //         game.cookie.directionX = 1
    //     }
        
    // }
    window.addEventListener('keydown', (e) => handleKeyDown(e))
}