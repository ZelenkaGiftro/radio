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
radio.setGroup(1)
