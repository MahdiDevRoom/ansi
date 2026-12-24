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

declare const _default: {
  reset:          string,  resetBold:           string,  
  resetDim:       string, resetItalic:          string,
  resetUnderline: string, resetDoubleUnderline: string, 
  resetBlink:     string, resetInverse:         string,
  resetHidden:    string, resetStrikethrough:   string,
  resetFg:        string, resetBg:              string,

  bold:            string, dim:           string, 
  italic:          string, underline:     string, 
  blink:           string, inverse:       string, 
  hidden:          string, strikethrough: string, 
  doubleUnderline: string,

  black:   string; brightBlack:   string;
  red:     string; brightRed:     string;
  green:   string; brightGreen:   string;
  yellow:  string; brightYellow:  string;
  blue:    string; brightBlue:    string;
  magenta: string; brightMagenta: string;
  cyan:    string; brightCyan:    string;
  white:   string; brightWhite:   string;

  blackBg:   string; brightBlackBg:   string;
  redBg:     string; brightRedBg:     string;
  greenBg:   string; brightGreenBg:   string;
  yellowBg:  string; brightYellowBg:  string;
  blueBg:    string; brightBlueBg:    string;
  magentaBg: string; brightMagentaBg: string;
  cyanBg:    string; brightCyanBg:    string;
  whiteBg:   string; brightWhiteBg:   string;

  color256: (n: number) => string;
  bgColor256: (n: number) => string;

  rgb: (r: number, g: number, b: number) => string;
  bgRgb: (r: number, g: number, b: number) => string;

  applicationModeOn:  string;
  applicationModeOff: string;

  alternateOn:  string;
  alternateOff: string;

  trackingOn:  string;
  trackingOff: string;

  dragTrackingOn:  string;
  dragTrackingOff: string;

  anyTrackingOn:  string;
  anyTrackingOff: string;

  sgrOn:  string;
  sgrOff: string;

  focusEventsOn:  string;
  focusEventsOff: string;

  allTrackingOff: string;

  bell: string;

  resetTerminal: string;

  clearFromCursor: string;
  clearToCursor:   string;
  clearScreen:     string;
  clearScrollback: string;
  clearLineRight:  string;
  clearLineLeft:   string;
  clearLine:       string;
  clearAll:        string;

  scrollUp: (n?: number) => string;
  scrollDown: (n?: number) => string;
  insertLines: (n?: number) => string;
  deleteLines: (n?: number) => string;
  insertCharacters: (n?: number) => string;
  deleteCharacters: (n?: number) => string;

  cursor: {
    home:    string;
    hide:    string;
    show:    string;
    save:    string;
    restore: string;
    
    up: (n?: number) => string;
    down: (n?: number) => string;
    right: (n?: number) => string;
    left: (n?: number) => string;
    nextLine: (n?: number) => string;
    prevLine: (n?: number) => string;
    column: (n: number) => string;
    row: (n: number) => string;
    to: (row: number, column: number) => string;
    forwardTab: (n?: number) => string;
    backwardTab: (n?: number) => string;
  };

  key: {
    escape:    string;
    enter:     string;
    lineFeed:  string;
    tab:       string;
    backspace: string;
    backTab:   string;
    up:        string;
    right:     string;
    down:      string;
    left:      string;
    home:      string;
    end:       string;
    insert:    string;
    delete:    string;
    pageUp:    string;
    pageDown:  string;

    f1:  string; f2:  string; f3:  string;
    f4:  string; f5:  string; f6:  string;
    f7:  string; f8:  string; f9:  string;
    f10: string; f11: string; f12: string;
  };

  application: {
    up:    string;
    down:  string;
    right: string;
    left:  string;
  };

  alternate: {
    home: string;
    end:  string;
  };

  parseMouse: (input: string) => {
    type: MouseEventType;
    x: number;
    y: number;
    button: MouseButton | null;
    shift: boolean;
    ctrl: boolean;
    alt: boolean;
  } | null;
  
};

export default _default;
