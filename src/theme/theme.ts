export interface ITheme {
  colors: {
    // Main
    middle: string;
    icon: string;
    accent: string;
    // Text
    title: string;
    mainText: string;
    secondaryText: string;
    accentForegroundText: string;
    neutralForegroundText: string;
    // Error
    error: string;
    // State
    warningState: string;
    warningStateText: string;
    activeState: string;
    success: string;
    canceledState: string;
    // Background
    pageBackground: string;
    disabledBackground: string;
    pageElementBackground: string;
    focusedElementBackground: string;
    focusedElementBackgroundOp50: string;
    darkBackground: string;
    quizBackground: string;
    surveyBackground: string;
    // Shadow
    elementShadowOp05: string;
    elementShadowOp10: string;
    elementShadowOp15: string;
    elementShadowOp20: string;
    elementShadowOp35: string;
    // Border
    componentBorder: string;
    componentBorderDarker: string;
    lightBorder: string;
    // Other
    facebook: string;
  };
  settings: {
    mainTransparency: number;
  };
}

export const lightTheme: ITheme = {
  colors: {
    // Main
    middle: '#9097A0',
    icon: '#929DAC',
    accent: '#FF622F',
    // Text
    title: '#262B32',
    mainText: '#5F6B7C',
    secondaryText: '#929DAC',
    accentForegroundText: '#FFFFFF',
    neutralForegroundText: '#FFFFFF',
    // Error
    error: '#E64646',
    // State
    warningState: '#FFBF0E',
    warningStateText: '#CB9500',
    activeState: '#4A72FF',
    success: '#00BF7A',
    canceledState: '#8B53EA',
    // Background
    pageElementBackground: '#FFFFFF',
    disabledBackground: '#EEEFF1',
    pageBackground: '#EEEFF1',
    focusedElementBackground: '#EEEFF1',
    focusedElementBackgroundOp50: '#F5F5F7',
    darkBackground: '#858D99',
    quizBackground: '#958FE6',
    surveyBackground: '#D34581',
    // Shadow
    elementShadowOp05: 'rgba(92, 100, 111, 0.05)',
    elementShadowOp10: 'rgba(92, 100, 111, 0.1)',
    elementShadowOp15: 'rgba(92, 100, 111, 0.15)',
    elementShadowOp20: 'rgba(92, 100, 111, 0.20)',
    elementShadowOp35: 'rgba(92, 100, 111, 0.35)',
    // Border
    componentBorder: 'rgba(95, 107, 124, 0.15)',
    componentBorderDarker: 'rgba(95, 107, 124, 0.33)',
    lightBorder: '#E0E0E0',
    // Other
    facebook: '#3B5998',
  },
  settings: {
    mainTransparency: 0.9,
  },
};
