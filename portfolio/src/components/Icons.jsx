const ids = {
  github: 'github', GitHub: 'github', linkedin: 'linkedin', leetcode: 'leetcode', codechef: 'codechef',
  React: 'react', 'Node.js': 'nodejs', Express: 'express', MongoDB: 'mongodb',
  Redis: 'redis', JavaScript: 'javascript', 'C++': 'cplusplus',
};

export function BrandIcon({ name, size = 18 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><use href={'/images/brands.svg#' + ids[name]} /></svg>;
}

export function Mark() {
  return <svg className="mark" width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
    <rect x="0" y="0" width="40" height="40" rx="12" fill="currentColor" />
    <g fill="none" stroke="#fff" strokeWidth="2.35" strokeLinejoin="round" strokeLinecap="round">
      <path d="M6.8 26.3 12.7 13l6 13.3m-9.2-4.4h7" />
      <path d="M31 15.4c-1.1-1.6-2.9-2.4-5.1-2.4-2.6 0-4.4 1.4-4.4 3.5 0 4.9 10.1 2.1 10.1 7.2 0 2-2 3.2-4.7 3.2-2.5 0-4.4-.9-5.6-2.6" />
    </g>
  </svg>;
}
