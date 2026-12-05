import { lazy, Suspense, useEffect, useRef } from 'react';
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { Header, Footer, Label } from './components/Layout';
import { projects } from './data/projects';
import { metadata } from './data/metadata';
import Home from './pages/Home';
const DeferredCaseStudy = lazy(() => import('./pages/CaseStudy'));

function RouteEffects() {
  const { pathname, hash } = useLocation();
  const previous = useRef(pathname);
  useEffect(() => {
    const meta = metadata(pathname);
    document.title = meta.title;
    const tags = [
      ['name','description',meta.description], ['name','robots',meta.index ? 'index,follow' : 'noindex,follow'],
      ['property','og:title',meta.title], ['property','og:description',meta.description], ['property','og:type',meta.type],
      ['property','og:image',meta.image], ['name','twitter:card','summary_large_image'], ['name','twitter:title',meta.title],
      ['name','twitter:description',meta.description], ['name','twitter:image',meta.image], ['property','og:url',meta.canonical],
    ];
    for (const [attr, key, value] of tags) {
      let el = document.head.querySelector('meta['+attr+'="'+key+'"]');
      if (!value) { el?.remove(); continue; }
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr,key); document.head.append(el); }
      el.content = value;
    }
    let canonical = document.querySelector('link[rel="canonical"]');
    if (meta.canonical) {
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
      canonical.href = meta.canonical;
    } else canonical?.remove();
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView();
    } else if (previous.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById('main')?.focus({ preventScroll: true });
    }
    previous.current = pathname;
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return <section className="missing section"><Label>404</Label><h1>Page not found.</h1><p>Browse the projects or return to the portfolio homepage.</p><Link className="btn primary" to="/">Back to homepage</Link></section>;
}
function ProjectRoute({ CaseStudy }) {
  const { id } = useParams();
  const project = projects.find(p=>p.id===id);
  return project ? <Suspense fallback={<p className="section" role="status">Opening case study…</p>}><CaseStudy key={id} project={project}/></Suspense> : <NotFound/>;
}
export default function App({ CaseStudy = DeferredCaseStudy }) {
  return <><a href="#main" className="skip-link">Skip to content</a><div className="site-shell" id="top">
    <RouteEffects/><Header/><main id="main" tabIndex="-1"><Routes><Route path="/" element={<Home/>}/><Route path="/projects/:id" element={<ProjectRoute CaseStudy={CaseStudy}/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/>
  </div></>;
}
