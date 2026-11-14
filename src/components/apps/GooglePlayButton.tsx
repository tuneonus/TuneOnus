import styles from './Product.module.css';

export default function GooglePlayButton({ href, appName }: { href?: string | null; appName: string }) {
  if (!href) {
    return (
      <div
        className={`${styles.playButton} ${styles.comingSoon}`}
        aria-label={`${appName} coming soon to Google Play`}
        title={`${appName} is currently in testing and coming soon to Google Play`}
      >
        <svg width="26" height="30" viewBox="0 0 26 30" fill="currentColor" aria-hidden="true">
          <path d="M2 1.5 24 15 2 28.5Z" />
        </svg>
        <span>
          <span className={styles.playCaption}>Coming soon to</span>
          <span className={styles.playName}>Google Play</span>
        </span>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.playButton}
      aria-label={`Get ${appName} on Google Play (opens in a new tab)`}
    >
      <svg width="26" height="30" viewBox="0 0 26 30" fill="currentColor" aria-hidden="true">
        <path d="M2 1.5 24 15 2 28.5Z" />
      </svg>
      <span>
        <span className={styles.playCaption}>Get it on</span>
        <span className={styles.playName}>Google Play</span>
      </span>
    </a>
  );
}
