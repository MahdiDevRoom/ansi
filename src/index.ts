/**
 * @name ansi
 * @version 1.1.0
 * @author MahdiDevRoom
 * @license MIT
 * @see http://github.com/mahdiDevRoom/ansi
 */

export type MouseButton =
  | 'left'
  | 'middle'
  | 'right'
  | 'extra1'
  | 'extra2';

export type MouseEventType =
  | 'press'
  | 'release'
  | 'move'
  | 'drag'
  | 'scrollUp'
  | 'scrollDown'
  | 'scrollLeft'
  | 'scrollRight';
  
export default {
  // Reset
  reset:          '\x1b[0m',  resetBold:            '\x1b[22m',  
  resetDim:       '\x1b[22m', resetItalic:          '\x1b[23m',
  resetUnderline: '\x1b[24m', resetDoubleUnderline: '\x1b[24m', 
  resetBlink:     '\x1b[25m', resetInverse:         '\x1b[27m',
  resetHidden:    '\x1b[28m', resetStrikethrough:   '\x1b[29m',
  resetFg:        '\x1b[39m', resetBg:              '\x1b[49m',

  // Effects
  bold:            '\x1b[1m', dim:           '\x1b[2m', 
  italic:          '\x1b[3m', underline:     '\x1b[4m', 
  blink:           '\x1b[5m', inverse:       '\x1b[7m', 
  hidden:          '\x1b[8m', strikethrough: '\x1b[9m', 
  doubleUnderline: '\x1b[21m',

  // Fg Colors
  black:   '\x1b[30m', brightBlack:   '\x1b[90m',
  red:     '\x1b[31m', brightRed:     '\x1b[91m',
  green:   '\x1b[32m', brightGreen:   '\x1b[92m',
  yellow:  '\x1b[33m', brightYellow:  '\x1b[93m',
  blue:    '\x1b[34m', brightBlue:    '\x1b[94m',
  magenta: '\x1b[35m', brightMagenta: '\x1b[95m',
  cyan:    '\x1b[36m', brightCyan:    '\x1b[96m',
  white:   '\x1b[37m', brightWhite:   '\x1b[97m',

  // Bg colors
  blackBg:   '\x1b[40m', brightBlackBg:   '\x1b[100m',
  redBg:     '\x1b[41m', brightRedBg:     '\x1b[101m',
  greenBg:   '\x1b[42m', brightGreenBg:   '\x1b[102m',
  yellowBg:  '\x1b[43m', brightYellowBg:  '\x1b[103m',
  blueBg:    '\x1b[44m', brightBlueBg:    '\x1b[104m',
  magentaBg: '\x1b[45m', brightMagentaBg: '\x1b[105m',
  cyanBg:    '\x1b[46m', brightCyanBg:    '\x1b[106m',
  whiteBg:   '\x1b[47m', brightWhiteBg:   '\x1b[107m',

  // 256 Colors
  color256:   (n: number) => `\x1b[38;5;${n}m`,
  bgColor256: (n: number) => `\x1b[48;5;${n}m`,

  // Rgb Colors
  rgb:   (r: number, g: number, b: number) => `\x1b[38;2;${r};${g};${b}m`,
  bgRgb: (r: number, g: number, b: number) => `\x1b[48;2;${r};${g};${b}m`,

  // Configs
  applicationModeOn: '\x1b[?1h',
  applicationModeOff: '\x1b[?1l',

  alternateOn: '\x1b[?1049h',
  alternateOff: '\x1b[?1049l',

  trackingOn: '\x1b[?1000h',
  trackingOff: '\x1b[?1000l',

  dragTrackingOn: '\x1b[?1002h',
  dragTrackingOff: '\x1b[?1002l',

  anyTrackingOn: '\x1b[?1003h',
  anyTrackingOff: '\x1b[?1003l',

  sgrOn: '\x1b[?1006h',
  sgrOff: '\x1b[?1006l',

  focusEventsOn: '\x1b[?1004h',
  focusEventsOff: '\x1b[?1004l',

  allTrackingOff:
    '\x1b[?1000l' +
    '\x1b[?1002l' +
    '\x1b[?1003l' +
    '\x1b[?1005l' +
    '\x1b[?1006l' +
    '\x1b[?1015l',

  // Screen
  bell: '\x07',
  
  resetTerminal: '\x1bc',

  clearFromCursor: '\x1b[0J',
  clearToCursor:   '\x1b[1J',
  clearScreen:     '\x1b[2J',
  clearScrollback: '\x1b[3J',

  clearLineRight: '\x1b[0K',
  clearLineLeft:  '\x1b[1K',
  clearLine:      '\x1b[2K',

  clearAll: '\x1b[3J\x1b[2J\x1b[H',

  scrollUp: (n = 1) => `\x1b[${n}S`,
  scrollDown: (n = 1) => `\x1b[${n}T`,

  insertLines: (n = 1) => `\x1b[${n}L`,
  deleteLines: (n = 1) => `\x1b[${n}M`,

  insertCharacters: (n = 1) => `\x1b[${n}@`,
  deleteCharacters: (n = 1) => `\x1b[${n}P`,

  // Cursor
  cursor: {
    home: '\x1b[H',
    hide: '\x1b[?25l',
    show: '\x1b[?25h',
    save: '\x1b[s',
    restore: '\x1b[u',

    up: (n = 1) => `\x1b[${n}A`,
    down: (n = 1) => `\x1b[${n}B`,
    right: (n = 1) => `\x1b[${n}C`,
    left: (n = 1) => `\x1b[${n}D`,

    nextLine: (n = 1) => `\x1b[${n}E`,
    prevLine: (n = 1) => `\x1b[${n}F`,

    column: (n: number) => `\x1b[${n}G`,
    row: (n: number) => `\x1b[${n}d`,
    to: (row: number, column: number) => `\x1b[${row};${column}H`,


    forwardTab: (n = 1) => `\x1b[${n}I`,
    backwardTab: (n = 1) => `\x1b[${n}Z`,
  },

  // Keys
  key: {
    escape:    '\x1b',
    enter:     '\r',
    lineFeed:  '\n',
    tab:       '\t',
    backspace: '\x7f',
    backTab:   '\x1b[Z',

    up:   '\x1b[A', right: '\x1b[C',
    down: '\x1b[B', left:  '\x1b[D',

    home:     '\x1b[H',
    end:      '\x1b[F',
    insert:   '\x1b[2~',
    delete:   '\x1b[3~',
    pageUp:   '\x1b[5~',
    pageDown: '\x1b[6~',

    f1:  '\x1bOP',   f2:  '\x1bOQ',   f3:  '\x1bOR',
    f4:  '\x1bOS',   f5:  '\x1b[15~', f6:  '\x1b[17~',
    f7:  '\x1b[18~', f8:  '\x1b[19~', f9:  '\x1b[20~',
    f10: '\x1b[21~', f11: '\x1b[23~', f12: '\x1b[24~',
  },

  // Application
  application: {
    up:    '\x1bOA',
    down:  '\x1bOB',
    right: '\x1bOC',
    left:  '\x1bOD',
  },

  // Alternate
  alternate: {
    home: '\x1bOH',
    end:  '\x1bOF',
  },

  // Parse Mouse
  parseMouse: (input: string) => {
    const match = input.match(/^\x1b\[<(\d+);(\d+);(\d+)([Mm])$/);
    if (!match) return null;

    const code = Number(match[1]);
    const x = Number(match[2]);
    const y = Number(match[3]);
    const action = match[4];

    const shift = (code & 4) !== 0;
    const alt = (code & 8) !== 0;
    const ctrl = (code & 16) !== 0;

    const motion = (code & 32) !== 0;
    const wheel = (code & 64) !== 0;
    const extra = (code & 128) !== 0;

    const buttonCode = code & 3;

    const buttonNames = ['left', 'middle', 'right', 'extra1', 'extra2'];

    let button: MouseButton | null = null;
    let type: MouseEventType;

    if (wheel) {
      type = ['scrollUp', 'scrollDown', 'scrollLeft', 'scrollRight'][buttonCode] as MouseEventType;
    } else {
      if (extra) {
        button = buttonCode === 0 ? 'extra1' : 'extra2';
      } else if (buttonCode !== 3) {
        button = buttonNames[buttonCode] as MouseButton | null;
      }

      if (motion) {
        type = button === null ? 'move' : 'drag';
      } else {
        type = action === 'M' ? 'press' : 'release';
      }
    }

    return { type, x, y, button, shift, ctrl, alt };
  }
};
