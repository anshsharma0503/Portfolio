import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { animate } from 'motion/mini';

export default function ImageViewer({ project, initialIndex, onDismiss }) {
  const [index, setIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef(null);
  const touch = useRef(null);
  const slides = project.screenshots;
  const active = slides[index];

  useEffect(() => {
    dialog.current.showModal();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const intro = animate(dialog.current, { opacity: [.86, 1] }, { duration: .18 });
    return () => intro.stop();
  }, []);

  function move(delta) {
    setZoomed(false);
    setIndex(current => (current + delta + slides.length) % slides.length);
  }
  function onKey(event) {
    if (zoomed && event.target.classList.contains('viewer-image')) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  }
  function endSwipe(event) {
    const start = touch.current;
    touch.current = null;
    if (!start || zoomed || event.touches.length) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - start.x;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(point.clientY - start.y) * 1.5) move(dx < 0 ? 1 : -1);
  }
  return <dialog className="lightbox" ref={dialog} aria-label={project.name + ' screenshot gallery'} onClose={onDismiss} onKeyDown={onKey}>
    <div className="lightbox-top"><span>{project.name} · {index + 1} / {slides.length}</span>
      <div className="viewer-tools">
        <button className="viewer-zoom" onClick={() => setZoomed(!zoomed)} aria-pressed={zoomed}>
          {zoomed ? <ZoomOut size={17}/> : <ZoomIn size={17}/>} {zoomed ? 'Fit to screen' : 'Actual size'}
        </button>
        <button aria-label="Close preview" onClick={() => dialog.current.close()} className="icon-btn"><X/></button>
      </div>
    </div>
    <figure>
      <div key={active.src} className={'viewer-image' + (zoomed ? ' actual-size' : '')}
        tabIndex={zoomed ? 0 : undefined} aria-label={zoomed ? 'Full-resolution screenshot, scroll to explore' : undefined}
        onTouchStart={e => { touch.current = e.touches.length === 1 ? {x: e.touches[0].clientX, y: e.touches[0].clientY} : null; }}
        onTouchCancel={() => { touch.current = null; }} onTouchEnd={endSwipe}>
        <img src={active.src} width={active.width} height={active.height} alt={active.alt}/>
      </div>
      <figcaption aria-live="polite"><strong>{active.title}</strong><span>{active.alt}</span></figcaption>
    </figure>
    {slides.length > 1 && <div className="lightbox-actions">
      <button onClick={() => move(-1)}><ChevronLeft size={18}/>Previous</button>
      <button onClick={() => move(1)}>Next<ChevronRight size={18}/></button>
    </div>}
  </dialog>;
}
