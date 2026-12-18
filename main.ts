input.onButtonPressed(Button.A, function () {
    radio.sendString("Hi!^_^")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
radio.setGroup(1)
