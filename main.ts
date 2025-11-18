// Move player left
input.onButtonPressed(Button.A, function () {
    if (player > 0) {
        player += 0 - 1
    }
})
// Move player right
input.onButtonPressed(Button.B, function () {
    if (player < 4) {
        player += 1
    }
})
let blockY = 0
let player = 0
player = 2
let blockX = 2
basic.forever(function () {
    basic.clearScreen()
    // Draw player
    led.plot(player, 4)
    // Draw falling block
    led.plot(blockX, blockY)
    // Move block down
    blockY += 1
    // Reset block to top and random column when it reaches bottom
    if (blockY > 4) {
        blockY = 0
        blockX = Math.randomRange(0, 4)
    }
    basic.pause(500)
})
