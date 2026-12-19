input.onPinPressed(TouchPin.P0, function () {
    basic.showLeds(`
        . # # # .
        # . . . #
        # . . . #
        # . . . #
        . # # # .
        `)
    radio.sendString("Good morning!")
})
input.onGesture(Gesture.TiltLeft, function () {
    basic.showLeds(`
        . . # . .
        . # . . .
        # # # # #
        . # . . .
        . . # . .
        `)
})
input.onGesture(Gesture.TiltRight, function () {
    basic.showLeds(`
        . . # . .
        . . . # .
        # # # # #
        . . . # .
        . . # . .
        `)
})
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
    music.setVolume(30)
    music.play(music.stringPlayable("C5 F - - - - - - ", 120), music.PlaybackMode.UntilDone)
})
input.onPinPressed(TouchPin.P2, function () {
    basic.showLeds(`
        . # # # .
        # . . # .
        . . # . #
        . # . . .
        # # # # .
        `)
    radio.sendString("Hello!")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        # # # # #
        # . . . #
        # # . # #
        # # # # #
        `)
    basic.showLeds(`
        # . . . #
        . # . # .
        . . # . .
        . # . # .
        # . . . #
        `)
    music.setVolume(30)
    music.play(music.stringPlayable("C D - - - - - - ", 120), music.PlaybackMode.UntilDone)
})
input.onPinPressed(TouchPin.P1, function () {
    basic.showLeds(`
        . . # . .
        . # # . .
        # . # . .
        . . # . .
        . . # . .
        `)
    radio.sendString("Bye!")
})
input.onGesture(Gesture.FreeFall, function () {
    basic.showLeds(`
        . # . # .
        # . . . #
        . # . # .
        # . . . #
        . # . # .
        `)
    basic.showLeds(`
        # . . . #
        . # . # .
        # . . . #
        . # . # .
        # . . . #
        `)
    basic.showLeds(`
        . # . # .
        # . . . #
        . # . # .
        # . . . #
        . # . # .
        `)
    basic.showLeds(`
        # . . . #
        . # . # .
        # . . . #
        . # . # .
        # . . . #
        `)
})
radio.setGroup(1)
