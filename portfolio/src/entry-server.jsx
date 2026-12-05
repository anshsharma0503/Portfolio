import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import CaseStudy from './pages/CaseStudy';

export function render(path) {
  return renderToString(<StaticRouter location={path}><App CaseStudy={CaseStudy}/></StaticRouter>);
}
