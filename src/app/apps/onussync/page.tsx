import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { JsonLd } from '../../../components/seo/JsonLd';
import styles from '../../../components/apps/Product.module.css';
import design from '../paisiq/page.module.css';
import { Card } from '../../../components/ui/Card';
import { ButtonLink } from '../../../components/ui/ButtonLink';
import { onusSync as app } from '../../../content/onussync';
import { absoluteUrl, siteConfig } from '../../../lib/site';

const title = 'OnusSync — AI Customer Support & Business Chatbot Platform | TuneOnus';
const description =
  'OnusSync by TuneOnus is an AI customer engagement platform: business AI assistants, a knowledge base, a website chatbot, human handoff, lead management, and a multi-tenant dashboard.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(app.detailsPath) },
  openGraph: {
    title,
    description,
    url: absoluteUrl(app.detailsPath),
    siteName: siteConfig.name,
    type: 'website',
    images: [{ url: siteConfig.ogImage, width: 1024, height: 1024, alt: 'TuneOnus — Tune The Future', type: 'image/jpeg' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [siteConfig.ogImage] },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: app.name,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description,
  url: absoluteUrl(app.detailsPath),
  publisher: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
};

export default function OnusSyncPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className={`section ${styles.page}`}>
        <div className="container">
          <Link href="/apps" className={styles.textLink}>&larr; All apps</Link>

          <div className={design.hero}>
            <div className={design.heroCopy}>
              <p className={design.badge}><span aria-hidden="true" /> Web platform &middot; {app.category}</p>
              <div className={styles.identity}>
                <h1 className={design.title}>{app.name}<span>Support that answers from your own knowledge.</span></h1>
              </div>
              <p className={styles.brand}>By {app.brand}</p>
              <p className={styles.description}>{app.description}</p>
              <div className={styles.actions}>
                <ButtonLink href={app.demoUrl} size="lg" external>Explore Live Demo</ButtonLink>
                <ButtonLink href={app.getStartedUrl} variant="outline" size="lg" external>Get Started</ButtonLink>
              </div>
            </div>
            <div className={design.heroArt}>
              <Image src={app.icon} alt="OnusSync logo" width={256} height={256} priority className={design.heroIcon} />
              <p>AI Customer Engagement</p>
              <span>A TuneOnus web platform</span>
            </div>
          </div>

          <section className={design.preview} aria-labelledby="what-title">
            <p className={design.sectionLabel}>WHAT ONUSSYNC DOES</p>
            <h2 id="what-title">An AI assistant for every business you run.</h2>
            <p className={styles.description}>
              A business uploads its documents, configures an assistant, and adds a chat widget to its website. Visitors ask
              questions and get answers from that business&rsquo;s own knowledge, while staff watch conversations, follow up on
              leads, and step in when a person should answer. Every business works in its own separate workspace.
            </p>
          </section>

          <section className={design.features} aria-labelledby="features-title">
            <p className={design.sectionLabel}>CAPABILITIES</p>
            <h2 id="features-title">Everything in one platform.</h2>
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

          <section className={design.install} aria-labelledby="cta-title">
            <div>
              <h2 id="cta-title">Try OnusSync</h2>
              <p className={styles.description}>
                Chat with the live demo, or create a workspace and set up your own assistant. OnusSync is actively being
                developed by TuneOnus.
              </p>
            </div>
            <div className={styles.actions} style={{ marginTop: 0 }}>
              <ButtonLink href={app.demoUrl} size="lg" external>Explore Live Demo</ButtonLink>
              <ButtonLink href={app.getStartedUrl} variant="outline" size="lg" external>Get Started</ButtonLink>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
