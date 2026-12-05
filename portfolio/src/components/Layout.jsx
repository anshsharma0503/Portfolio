import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail, Menu, MessageCircle, X } from 'lucide-react';
import { profile } from '../data/profile';
import { BrandIcon, Mark } from './Icons';

export const socialNames = { github: 'GitHub', linkedin: 'LinkedIn', leetcode: 'LeetCode', codechef: 'CodeChef' };

export function SocialLinks({ compact = false }) {
  return <div className={'socials' + (compact ? ' compact' : '')}>{Object.entries(socialNames).map(([key, label]) => (
    <a key={key} href={profile.links[key]} target="_blank" rel="noreferrer" aria-label={label} title={label}>
      <BrandIcon name={key} /><span className={compact ? 'sr-only' : ''}>{label}</span>
    </a>
  ))}</div>;
}

export function CVLink({ small = false }) {
  return <a className={small ? 'nav-pill' : 'btn secondary'} href={profile.links.resume} download="Ansh-Sharma-Resume.pdf">
    <Download size={16} aria-hidden="true" />{small ? 'CV' : 'Download CV'}
  </a>;
}

export function CopyEmail({ small = false }) {
  const [message, setMessage] = useState('');
  const timeout = useRef();
  useEffect(() => () => clearTimeout(timeout.current), []);
  async function copy() {
    let success = false;
    try {
      await navigator.clipboard.writeText(profile.email);
      success = true;
    } catch {
      const field = document.createElement('textarea');
      const focused = document.activeElement;
      field.value = profile.email;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      try { success = document.execCommand('copy'); } catch { /* Show the address for manual copying. */ }
      field.remove();
      focused?.focus();
    }
    setMessage(success ? 'Copied!' : profile.email);
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setMessage(''), success ? 2200 : 7000);
  }
  return <span className="copy-wrap"><button type="button" className={small ? 'nav-pill copy-pill' : 'text-action'} onClick={copy} aria-label={message === 'Copied!' ? 'Copied!' : small ? 'Copy email address' : 'Copy address to clipboard'}>
    {message === 'Copied!' ? <Check size={15} /> : <Copy size={15} />}{message === 'Copied!' ? message : (small ? 'Copy email' : 'Copy address')}
  </button><span role="status" className={message && message !== 'Copied!' ? 'copy-fallback' : 'sr-only'}>{message}</span></span>;
}

export function Header() {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const close = () => dialog.current?.close();
  const wordmark = <><Mark /><span>Ansh Sharma<span className="wordmark-period">.</span></span></>;
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia('(min-width: 1021px)');
    const resize = () => { if (mq.matches) close(); };
    mq.addEventListener('change', resize);
    return () => mq.removeEventListener('change', resize);
  }, [open]);
  return <header className="topbar">
    <Link className="wordmark" to="/" aria-label="Ansh Sharma, homepage">{wordmark}</Link>
    <div className="topbar-tools"><CopyEmail small /><CVLink small /></div>
    <nav className="desktop-nav" aria-label="Main navigation">
      <a href="/#about">About</a><a href="/#projects">Projects</a><a href="/#contact">Contact</a>
      <SocialLinks compact />
    </nav>
    <button type="button" className="menu-button" aria-haspopup="dialog" aria-expanded={open} onClick={() => { dialog.current.showModal(); setOpen(true); }} aria-label="Open navigation menu"><Menu size={21} /></button>
    <dialog ref={dialog} className="mobile-drawer" aria-labelledby="menu-heading" onClose={() => setOpen(false)} onClick={e => { if (e.target === dialog.current) close(); }}>
      <div className="menu-body"><div className="drawer-top"><strong id="menu-heading">Navigation</strong><button className="icon-btn" onClick={close} aria-label="Close menu"><X /></button></div>
      <nav aria-label="Mobile navigation">{[['About', 'about'], ['Projects','projects'], ['Contact','contact']].map(([label, id]) =>
        <a key={id} onClick={close} href={'/#' + id}>{label}<ArrowUpRight size={22} /></a>)}</nav>
      <SocialLinks /><CopyEmail /></div>
    </dialog>
  </header>;
}

export function Contact() {
  return <section id="contact" className="contact section" aria-labelledby="contact-title">
    <div className="contact-icon"><MessageCircle size={25} strokeWidth={1.6} /></div>
    <div className="kicker">07 / Contact</div>
    <h2 id="contact-title">Let's build something meaningful.</h2>
    <p>I'm open to entry-level software engineering roles, internships and conversations about building useful software. I'd love to hear what you're working on.</p>
    <div className="actions"><a className="btn primary" href={'mailto:' + profile.email}><Mail size={17} />Email me<ArrowUpRight size={16} /></a>
      <a className="btn secondary" href={profile.links.linkedin} target="_blank" rel="noreferrer"><BrandIcon name="linkedin" size={16} />Connect on LinkedIn</a></div>
    <div className="contact-email"><a href={'mailto:' + profile.email}>{profile.email}</a><CopyEmail /></div>
    <div className="contact-links"><span>Ghaziabad, India</span><CVLink small/>{profile.showPhone && profile.phone && <a href={'tel:' + profile.phone.replace(/[^+\d]/g, '')}>{profile.phone}</a>}</div>
  </section>;
}

export function Footer() {
  return <footer><div><Link to="/" className="footer-name">Ansh Sharma.</Link><p>© {new Date().getFullYear()} Ansh Sharma · Designed and built with React.</p></div>
    <div className="footer-links"><SocialLinks compact /><a className="icon-btn" href="#top" aria-label="Back to top" title="Back to top"><ArrowUp size={18} /></a></div>
  </footer>;
}

export function Label({ children }) { return <div className="kicker"><span className="kicker-line" />{children}</div>; }

export function ExternalProjectLinks({ project }) {
  return <div className="external-project-links">
    <a href={project.github} target="_blank" rel="noreferrer"><BrandIcon name="github" size={16} />GitHub</a>
    <a href={project.live} target="_blank" rel="noreferrer">Live demo<ArrowUpRight size={14} /></a>
  </div>;
}
