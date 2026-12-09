import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

/* Small interactive buttons used in the nav, hero and contact card. */

/**
 * Email link that always gives feedback. mailto: does nothing on computers without a mail app,
 * so a click also copies the address and shows a toast with a Gmail shortcut.
 */
export function EmailButton({ email, className = "btn", children }: { email: string; className?: string; children: ReactNode }) {
  const [shown, setShown] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = () => {
    void copyText(email);
    setShown(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShown(false), 5000);
  };

  return (
    <>
      <a className={className} href={`mailto:${email}`} onClick={onClick}>
        {children}
      </a>
      {shown && (
        <div className="toast" role="status">
          <span>
            Copied <strong>{email}</strong>
          </span>
          <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`} target="_blank" rel="noreferrer">
            Open Gmail ↗
          </a>
          <button type="button" className="toast-close" aria-label="Dismiss" onClick={() => setShown(false)}>
            ×
          </button>
        </div>
      )}
    </>
  );
}

/** The address itself as a button: one click copies it, and the button confirms. */
export function CopyEmail({ email, className = "btn" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = () => {
    void copyText(email);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button type="button" className={`${className} copy-email${copied ? " is-copied" : ""}`} onClick={onClick} aria-label={`Copy email address ${email}`}>
      <span aria-live="polite">{copied ? "Copied!" : email}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {copied ? (
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        ) : (
          <>
            <rect x="8" y="8" width="12" height="12" rx="2.5" />
            <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
          </>
        )}
      </svg>
    </button>
  );
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}

/**
 * Opens the résumé in an in-page PDF viewer. Where the browser can't show PDFs inline
 * (most phones), the link simply opens the file in a new tab instead.
 */
export function ResumeButton({ href, className = "btn", children }: { href: string; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  const onClick = (e: MouseEvent) => {
    const canEmbed = navigator.pdfViewerEnabled !== false && window.matchMedia("(min-width: 700px)").matches;
    if (!canEmbed || e.metaKey || e.ctrlKey || e.shiftKey) return; // let the browser open it normally
    e.preventDefault();
    setOpen(true);
  };

  return (
    <>
      <a className={className} href={href} target="_blank" rel="noreferrer" onClick={onClick}>
        {children}
      </a>
      {open && (
        <dialog
          ref={dialog}
          className="pdf-dialog"
          aria-label="Résumé"
          onClose={() => setOpen(false)}
          onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current?.close(); // click on the backdrop
          }}
        >
          <div className="pdf-bar">
            <strong>Résumé</strong>
            <div className="pdf-actions">
              <a className="btn btn-sm" href={href} download="Gerona-resume.pdf">
                Download ↓
              </a>
              <a className="btn btn-sm" href={href} target="_blank" rel="noreferrer">
                New tab ↗
              </a>
              <button type="button" className="btn btn-sm pdf-close" aria-label="Close résumé" onClick={() => dialog.current?.close()}>
                ×
              </button>
            </div>
          </div>
          <iframe className="pdf-frame" src={`${href}#view=FitH`} title="Résumé PDF" />
        </dialog>
      )}
    </>
  );
}

type Theme = "light" | "dark";

/** Light / dark switch. The choice is saved; first visits follow the system setting (see index.html). */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#17161c" : "#fbf8f4");
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode: the choice just won't persist */
    }
  };

  const dark = theme === "dark";
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
          </>
        ) : (
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
        )}
      </svg>
    </button>
  );
}
