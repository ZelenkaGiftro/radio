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
input.onGesture(Gesture.Shake, function () {
    music.setVolume(30)
    music.play(music.stringPlayable("C5 B F C5 B F C5 B ", 120), music.PlaybackMode.UntilDone)
    basic.showLeds(`
        . # # # .
        . # . . .
        . # # # .
        . . . # .
        . # # # .
        `)
    basic.showLeds(`
        . # # # .
        # . . . #
        # . . . #
        # . . . #
        . # # # .
        `)
    basic.showLeds(`
        . # # # .
        . # . . .
        . # # # .
        . . . # .
        . # # # .
        `)
    radio.sendString("SOS")
})
radio.setGroup(1)
