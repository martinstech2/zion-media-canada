export function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Zion Media Canada home">
      <svg className="z-mark" aria-hidden="true" viewBox="0 0 44 40" fill="currentColor">
        <path d="M9 2H43L35.5 10H1.5zM24 13.5H35L20 26.5H9zM8.5 30H42.5L35 38H1z" />
      </svg>
      <span>
        Zion Media<small>Canada</small>
      </span>
    </a>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="kicker">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}
