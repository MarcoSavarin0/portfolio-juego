export function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 15 15 3M4 3h11v11"/>
  </svg>;
}

export function Chat() {
  return <svg aria-hidden="true" viewBox="0 0 20 18" width="20" height="18" fill="currentColor">
    <path fillRule="evenodd" d="M2 0h16v2h2v10h-2v2H9v2H7v2H3v-4H2v-2H0V2h2zm0 2v10h3v4h1v-2h2v-2h10V2z"/>
    <path d="M5 6h2v2H5zm4 0h2v2H9zm4 0h2v2h-2z"/>
  </svg>;
}

export function Browser() {
  return <PixelIcon>
    <path d="M2 3h20v1h1v16h-1v1H2v-1H1V4h1z"/>
    <path fill="#fff" d="M2.5 4.5h19v15h-19z"/>
    <path fill="var(--accent)" d="M2.5 4.5h19V8h-19z"/>
    <path d="M2 8h20v1H2zm2-3h1.5v1.5H4zm3 0h1.5v1.5H7zM10 5h1.5v1.5H10zm-2 6h2v2H8v2h2v2H8v-2H6v-2h2zm6 0h2v2h2v2h-2v2h-2v-2h2v-2h-2zM12 11h1v3h-1v3h-1v-3h1z"/>
  </PixelIcon>;
}

export function Applications() {
  return <PixelIcon>
    <path d="M1 5h15v16H1zm7-3h15v15h-6V5H8z"/>
    <path fill="var(--accent)" d="M10 3.5h11.5v12H17V5h-7z"/>
    <path fill="#fff" d="M2.5 6.5h12v13h-12z"/>
    <path d="M2 9h13v1H2zm2 3h3v3H4zm5 0h4v1.5H9zm0 3h4v1.5H9z"/>
  </PixelIcon>;
}

export function Automation() {
  return <PixelIcon>
    <path d="M9 1h6v3h2V3h2v2h2v2h-1v2h3v6h-3v2h1v2h-2v2h-2v-1h-2v3H9v-3H7v1H5v-2H3v-2h1v-2H1V9h3V7H3V5h2V3h2v1h2z"/>
    <path fill="var(--accent)" d="M10.5 2.5h3V6h4V5h1v1h.5v1h-1v3.5h3v3h-3V17h1v1h-1v1h-1v-1h-4v3.5h-3V18h-4v1h-1v-1h-1v-1h1v-3.5h-3v-3h3V7h-1V6h1V5h1v1h4z"/>
    <path d="M10 8h4v1h1v1h1v4h-1v1h-1v1h-4v-1H9v-1H8v-4h1V9h1z"/>
    <path fill="#fff" d="M11 10h2v1h1v2h-1v1h-2v-1h-1v-2h1z"/>
  </PixelIcon>;
}

export function Connection() {
  return <PixelIcon>
    <path d="M1 3h9v8H6v5h4v-3h3v-2h3V8h-2V1h9v7h-5v5h-3v2h-3v3H6v3H4v-3H2v-2h2v-5H1zm13 12h9v8h-9z"/>
    <path fill="var(--accent)" d="M2.5 4.5h6v5h-6zm13 12h6v5h-6z"/>
    <path fill="#fff" d="M15.5 2.5h6v4h-6z"/>
  </PixelIcon>;
}

function PixelIcon({ children }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="36" height="36" fill="currentColor">{children}</svg>;
}
