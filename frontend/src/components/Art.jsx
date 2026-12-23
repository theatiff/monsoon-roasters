const BACKGROUND = { hot: '#f6d5c1', cold: '#cfe0d3', bake: '#f7e3b5', bean: '#e6d6ea' };

const SHAPES = {
  hot: (
    <>
      <path d="M35 45h45v20a22 22 0 0 1-45 0z" fill="#fff" />
      <path d="M80 50c18 0 14 24-4 22" stroke="#fff" strokeWidth="6" fill="none" />
      <ellipse cx="57" cy="47" rx="20" ry="5" fill="#8a5a3c" />
      <path d="M48 35q-8-9 0-18M64 35q-8-9 0-18" stroke="#96573c" strokeWidth="3" fill="none" />
    </>
  ),
  cold: (
    <>
      <path d="M38 25h44l-6 68H44z" fill="#fff" />
      <path d="M41 45h38l-4 44H45z" fill="#a8704d" />
      <path d="M62 55L76 8" stroke="#c8657a" strokeWidth="5" />
      <path d="M47 52h12v12H47z" fill="#fff8" />
    </>
  ),
  bake: (
    <>
      <ellipse cx="60" cy="78" rx="45" ry="10" fill="#fff" />
      <path d="M25 72q5-40 35-40t35 40z" fill="#d99a5b" />
      <path d="M42 68q2-25 18-28q20 6 16 24q-8 10-16 0q2-12 10-7" stroke="#8a5a3c" strokeWidth="4" fill="none" />
    </>
  ),
  bean: (
    <g fill="#8a5a3c" transform="rotate(30 60 50)">
      <ellipse cx="60" cy="50" rx="25" ry="36" />
      <path d="M60 15q-16 18 0 35t0 35" stroke="#f0c4a4" strokeWidth="5" fill="none" />
    </g>
  ),
};

export default function Art({ kind }) {
  return (
    <div>
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <circle cx="60" cy="50" r="48" fill={BACKGROUND[kind]} />
        {SHAPES[kind]}
      </svg>
    </div>
  );
}
