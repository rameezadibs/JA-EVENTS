import { renderToString } from 'react-dom/server';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';

export function render(url = '/') {
  return renderToString(
    <MotionConfig initial={false}>
      <App initialUrl={url} />
    </MotionConfig>
  );
}
