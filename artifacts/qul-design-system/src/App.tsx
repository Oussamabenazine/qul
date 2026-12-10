import { DesignSystemBrowser } from './preview/DesignSystemBrowser';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from 'next-themes';
import { LanguageProvider } from './hooks/use-lang';
import { TooltipProvider } from './components/ui/tooltip';
import { Toaster as ToastPrimitivesHost } from './components/ui/toaster';
import { Toaster as SonnerHost } from './components/ui/sonner';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem={false}
        storageKey="qul_theme"
        disableTransitionOnChange
      >
        <LanguageProvider>
          <TooltipProvider>
            <DesignSystemBrowser />
            <ToastPrimitivesHost />
            <SonnerHost />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
