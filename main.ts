input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        . . . . .
        # # # # #
        # . . . #
        # # . # #
        # # # # #
        `)
    basic.showLeds(`
        . # # . .
        . # . . .
        # # # # #
        . # . . .
        . # # . .
        `)
    radio.sendString("Hi!^_^")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
radio.setGroup(1)
