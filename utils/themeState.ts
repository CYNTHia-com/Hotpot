export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  background: string;
  card: string;
  text: string;
  subtext: string;
  border: string;
  headerBg: string;
  inputBg: string;
  cardBorder: string;
  brandRed: string;
  lightRed: string;
  statusBar: 'dark-content' | 'light-content';
}

const lightColors: ThemeColors = {
  background: '#FCFCFC',
  card: '#FFFFFF',
  text: '#1A1A1A',
  subtext: '#666666',
  border: '#F0F0F0',
  headerBg: '#FFFFFF',
  inputBg: '#F5F5F5',
  cardBorder: '#EEEEEE',
  brandRed: '#D31E00',
  lightRed: '#FFF2F0',
  statusBar: 'dark-content'
};

const darkColors: ThemeColors = {
  background: '#121212',
  card: '#1E1E1E',
  text: '#FFFFFF',
  subtext: '#AAAAAA',
  border: '#292929',
  headerBg: '#1E1E1E',
  inputBg: '#2C2C2C',
  cardBorder: '#292929',
  brandRed: '#FF4D30', // Brighter red for better contrast in dark mode
  lightRed: '#2D1E1B',
  statusBar: 'light-content'
};

type ThemeListener = (theme: ThemeMode, colors: ThemeColors) => void;

let currentTheme: ThemeMode = 'light';
const listeners = new Set<ThemeListener>();

export const themeState = {
  getTheme(): ThemeMode {
    return currentTheme;
  },

  getColors(): ThemeColors {
    return currentTheme === 'light' ? lightColors : darkColors;
  },

  setTheme(theme: ThemeMode) {
    currentTheme = theme;
    const colors = this.getColors();
    listeners.forEach(listener => listener(currentTheme, colors));
  },

  toggleTheme() {
    this.setTheme(currentTheme === 'light' ? 'dark' : 'light');
  },

  subscribe(listener: ThemeListener) {
    listeners.add(listener);
    // Initial call
    listener(currentTheme, this.getColors());
    return () => {
      listeners.delete(listener);
    };
  }
};
