input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        # . . . #
        . # . # .
        . . # . .
        . # . # .
        # . . . #
        `)
    music.play(music.stringPlayable("C - - - - - - - ", 120), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . # . # .
        . . . . .
        # . . . #
        # . . . #
        . # # # .
        `)
    music.play(music.stringPlayable("G - - - - - - - ", 120), music.PlaybackMode.UntilDone)
})
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    basic.showString("Info:")
    basic.showString("A = WC bezet")
    basic.showString("B = WC Vrij")
})
basic.showString("welkom bij WC SYSTEEM!")
basic.showString("Versie")
basic.showNumber(1)
basic.showString("Bedankt voor het gebruiken van vikie systems")
basic.showIcon(IconNames.Heart)
