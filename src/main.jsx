import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// स्व-होस्टेड देवनागरी फ़ॉन्ट (Unicode-range उपसमुच्चय सहित — केवल आवश्यक ग्लिफ़ डाउनलोड होते हैं)
import '@fontsource/noto-serif-devanagari/600.css';
import '@fontsource/noto-serif-devanagari/700.css';
import '@fontsource/noto-serif-devanagari/800.css';
import '@fontsource/tiro-devanagari-hindi/400.css';
import '@fontsource/noto-sans-devanagari/400.css';
import '@fontsource/noto-sans-devanagari/500.css';
import '@fontsource/noto-sans-devanagari/600.css';
import '@fontsource/noto-sans-devanagari/700.css';

import './index.css';
import App from './App';
import { AudioProvider } from './audio/AudioProvider';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AudioProvider>
      <App />
    </AudioProvider>
  </StrictMode>,
);
