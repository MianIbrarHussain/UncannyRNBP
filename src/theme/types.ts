/**
 * Theme type: semantic tokens. Both light and dark themes satisfy this.
 */
export interface Theme {
  colors: {
    background: string;
    surface: string;
    primary: string;
    secondary: string;
    textPrimary: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
  };
  spacing: { xs: number; sm: number; md: number; lg: number; xl: number };
  typography: {
    h1: { fontSize: number; fontWeight: '700' };
    h2: { fontSize: number; fontWeight: '600' };
    h3: { fontSize: number; fontWeight: '600' };
    body: { fontSize: number; fontWeight: '400' };
    caption: { fontSize: number; fontWeight: '400' };
  };
  radius: { sm: number; md: number; lg: number; xl: number };
  shadows: {
    sm: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
    md: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
  };
}
