music.play(music.stringPlayable("C5 B A E F A B C5 ", 120), music.PlaybackMode.UntilDone)
basic.showLeds(`
    . # . # .
    # # # # #
    # # # # #
    . # # # .
    . . # . .
    `)
basic.showLeds(`
    # . . . .
    # . . . .
    # . . . .
    # . . . .
    # # # # #
    `)
basic.showLeds(`
    # # # # #
    . . . # .
    . . # . .
    . # . . .
    . # # # #
    `)
basic.showLeds(`
    # # # # #
    # . . . .
    # # # # #
    # . . . .
    # # # # #
    `)
basic.showLeds(`
    # . . . .
    # . . . .
    # . . . .
    # . . . .
    # # # # #
    `)
basic.showIcon(IconNames.Rollerskate)
music.play(music.stringPlayable("C5 D A D - A F C ", 324), music.PlaybackMode.UntilDone)
radio.sendValue("fm", 100)
