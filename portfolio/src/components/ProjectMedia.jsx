import { lazy, Suspense, useRef, useState } from 'react';
import { Expand } from 'lucide-react';

const ImageViewer = lazy(() => import('./ImageViewer'));
const imageSizes = {
  card: '(min-width: 1400px) 590px, (min-width: 761px) 44vw, 90vw',
  hero: '(min-width: 1400px) 590px, (min-width: 1021px) 45vw, 87vw',
  grid: '(min-width: 1280px) 380px, (min-width: 1021px) 30vw, (min-width: 561px) 43vw, 88vw',
};

export function Gallery({ project, placement = 'grid' }) {
  const [selected, setSelected] = useState(null);
  const opener = useRef(null);
  const slides = project.screenshots;
  if (!slides.length) return <p className="media-pending">Screenshots pending for {project.name}.</p>;

  const isGrid = placement === 'grid';
  const compactGrid = isGrid && slides.length <= 4;
  const sizes = compactGrid ? '(min-width: 1400px) 560px, (min-width: 561px) 44vw, 88vw' : imageSizes[placement];
  const thumbnails = isGrid ? slides : [slides.find(slide => slide.cover) || slides[0]];
  function open(event, slide) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setSelected(slides.indexOf(slide));
  }
  function close() {
    setSelected(null);
    opener.current?.focus({ preventScroll: true });
  }

  return <>
    <div className={isGrid ? 'gallery-grid' : 'cover-gallery'} data-compact={compactGrid || undefined}>
      {thumbnails.map((slide, index) => {
        const image = slide.preview || slide;
        return <a className="gallery-thumb" key={slide.src} href={slide.src}
          aria-haspopup="dialog" aria-label={'Expand ' + slide.title}
          onClick={event => open(event, slide)}>
          <span className="thumb-frame">
            <img src={image.src} srcSet={image.srcSet} sizes={sizes}
              width={image.width} height={image.height} alt={image.alt}
              loading={placement === 'hero' ? 'eager' : 'lazy'} decoding="async" />
          </span>
          <span className="thumb-caption">
            <span>{isGrid && <span className="slide-number">{String(index + 1).padStart(2, '0')} / </span>}{slide.title}</span>
            <span className="thumb-count">{!isGrid && slides.length + ' views'}<Expand size={15} /></span>
          </span>
        </a>;
      })}
    </div>
    {selected !== null && <Suspense fallback={<span role="status" className="sr-only">Opening screenshot</span>}>
      <ImageViewer project={project} initialIndex={selected} onDismiss={close}/>
    </Suspense>}
  </>;
}
