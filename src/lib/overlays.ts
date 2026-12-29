// The dock and menus open the lazily loaded overlays through window events.
export const OPEN_COMMAND_MENU = "open-command-menu";
export const TOGGLE_TERMINAL = "toggle-terminal";

export const openCommandMenu = () => window.dispatchEvent(new Event(OPEN_COMMAND_MENU));
export const toggleTerminal = () => window.dispatchEvent(new Event(TOGGLE_TERMINAL));
