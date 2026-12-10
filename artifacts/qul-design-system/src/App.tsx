import { DesignSystemBrowser } from './preview/DesignSystemBrowser';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './hooks/use-lang';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <DesignSystemBrowser />
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
