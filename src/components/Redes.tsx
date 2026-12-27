import { SOCIAL } from "@/lib/redes"
import styles from "./SiteNav.module.css"

/** Os ícones das redes: no pé da barra do site (NavRail) e na
 *  /negocio-local (RodapeLocal). Abrem em outra aba. */
export default function Redes({ className = "" }: { className?: string }) {
  return (
    <ul className={`${styles.icons} ${className}`}>
      {SOCIAL.map(({ label, href: url, d }) => (
        <li key={label}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`no-underline ${styles.icon}`}
            aria-label={label}
            title={label}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path d={d} fill="currentColor" />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
