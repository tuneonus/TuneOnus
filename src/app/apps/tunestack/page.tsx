import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import GooglePlayButton from '../../../components/apps/GooglePlayButton';
import styles from '../../../components/apps/Product.module.css';
import design from '../paisiq/page.module.css';
import { Card } from '../../../components/ui/Card';
import { apps } from '../../../content/apps';
import { absoluteUrl, siteConfig } from '../../../lib/site';
import { JsonLd } from '../../../components/seo/JsonLd';
import { appJsonLd } from '../../../lib/structuredData';

const app = apps[1];
const title = 'TuneStack — Inventory & Stock Management App | TuneOnus';
const description = 'Meet TuneStack, the offline inventory app by TuneOnus for Android. Manage products, track stock, and record sales and purchases.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(app.detailsPath) },
  openGraph: {
    title, description, url: absoluteUrl(app.detailsPath), siteName: siteConfig.name, type: 'website',
    images: [{ url: app.socialImage, width: 1024, height: 500, alt: 'TuneStack — Inventory, stock, sales, and purchases.' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [app.socialImage] },
};

export default function TuneStackAppPage() {
  return (
    <>
      <JsonLd data={appJsonLd(app)} />
      <Navbar />
      <main className={`section ${styles.page}`}>
        <div className="container">
          <Link href="/apps" className={styles.textLink}>← All apps</Link>
          <div className={design.hero}>
            <div className={design.heroCopy}>
              <p className={design.badge}><span aria-hidden="true" /> For Android · {app.category}</p>
              <div className={styles.identity}>
                <h1 className={design.title}>{app.name}{' '}<span>Stock, made simple.</span></h1>
              </div>
              <p className={styles.brand}>By {app.brand}</p>
              <p className={styles.description}>{app.description}</p>
              <div className={styles.actions}>
                <GooglePlayButton href={app.playStoreUrl} appName={app.name} />
                <Link href={app.privacyPath} className={styles.textLink}>Privacy Policy</Link>
                <a href={`mailto:${siteConfig.email}`} className={styles.textLink}>TuneStack support</a>
              </div>
            </div>
            <div className={design.heroArt}>
              <Image src={app.icon} alt="TuneStack app icon" width={256} height={256} preload className={design.heroIcon} />
              <p>Inventory & Stock</p>
              <span>A TuneOnus app for Android</span>
            </div>
          </div>
          <section className={design.preview} aria-labelledby="screenshots-title">
            <p className={design.sectionLabel}>INSIDE THE APP</p>
            <h2 id="screenshots-title">A clearer view of your business.</h2>
            <p className={styles.description}>Explore TuneStack’s onboarding, inventory dashboard, and business tools.</p>
            <figure className={styles.showcase}>
              <a href={app.showcase} target="_blank" rel="noopener noreferrer" className={styles.showcaseLink}
                aria-label="View the TuneStack three-screen showcase at full size (opens in a new tab)">
                <Image src={app.showcase} width={app.showcaseWidth} height={app.showcaseHeight}
                  alt="TuneStack onboarding, inventory dashboard, and business tools shown on three phone screens."
                  sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1200px) calc(100vw - 64px), 1136px"
                  className={styles.showcaseImage} />
              </a>
              <figcaption className={styles.showcaseCaption}>TuneStack onboarding, dashboard, and tools. Select the image to view it at full size.</figcaption>
            </figure>
          </section>
          <section className={design.features} aria-labelledby="features-title">
            <p className={design.sectionLabel}>BUILT FOR YOUR BUSINESS</p>
            <h2 id="features-title">Simple tools. More clarity.</h2>
            <div className={styles.featureGrid}>
              {app.features.map((feature, index) => (
                <Card key={feature.title} className={design.feature}>
                  <span className={design.featureNumber} aria-hidden="true">0{index + 1}</span>
                  <h3>{feature.title}</h3>
                  <p className={styles.description}>{feature.description}</p>
                </Card>
              ))}
            </div>
          </section>
          <section className={design.install} aria-labelledby="install-title">
            <div>
              <h2 id="install-title">Get TuneStack for Android</h2>
              <p className={styles.description}>An inventory and stock management app from TuneOnus. Play Store access depends on release and testing availability.</p>
            </div>
            <GooglePlayButton href={app.playStoreUrl} appName={app.name} />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
