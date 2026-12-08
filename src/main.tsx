import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const fontStylesheet = document.querySelector<HTMLLinkElement>(
  'link[data-nonblocking-fonts]'
);
if (fontStylesheet) {
  const enableFontStylesheet = () => {
    fontStylesheet.media = 'all';
  };
  if (fontStylesheet.sheet) enableFontStylesheet();
  else fontStylesheet.addEventListener('load', enableFontStylesheet, { once: true });
}

createRoot(document.getElementById('root')!).render(<App />);
