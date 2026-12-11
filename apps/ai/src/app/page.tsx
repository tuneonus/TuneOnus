import Image from "next/image";
import styles from "./page.module.css";
import { absoluteUrl, products, siteConfig } from "../lib/site";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: { "@id": `${siteConfig.mainSiteUrl}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TuneOnus AI products",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.name,
      description: product.description,
      url: product.url,
    })),
  },
];

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className={styles.header}>
        <div className={`container ${styles.navContainer}`}>
          <a href={absoluteUrl("/")} className={styles.logo} aria-label="TuneOnus AI home">
            <Image src="/icon.svg" alt="" width={38} height={38} priority className={styles.logoMark} />
            <span className={styles.logoText}>
              Tune<span>Onus</span> <em>AI</em>
            </span>
          </a>
          <a href={siteConfig.mainSiteUrl} className={styles.navLink}>
            tuneonus.com
          </a>
        </div>
      </header>

      <main className={styles.main}>
        <section className={`container ${styles.hero}`}>
          <p className={styles.eyebrow}>TuneOnus AI</p>
          <h1>
            AI products built by <span className="text-gradient">TuneOnus</span>
          </h1>
          <p className={styles.lead}>
            Tools that help businesses connect their systems, automate everyday work and stay close to their customers.
          </p>
        </section>

        <section className={`container ${styles.products}`} aria-labelledby="products-heading">
          <h2 id="products-heading">Our products</h2>
          <ul className={styles.grid}>
            {products.map((product) => (
              <li key={product.name} className={styles.card}>
                <h3>{product.name}</h3>
                <p className={styles.tagline}>{product.tagline}</p>
                <p className={styles.description}>{product.description}</p>
                <a href={product.url} className={styles.cta}>
                  Visit {product.name}
                  <span aria-hidden="true"> →</span>
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.more}>More TuneOnus AI products will be listed here as they launch.</p>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <p>© {year} TuneOnus</p>
          <nav aria-label="Footer" className={styles.footerLinks}>
            <a href={siteConfig.mainSiteUrl}>tuneonus.com</a>
            <a href={`${siteConfig.mainSiteUrl}/privacy`}>Privacy</a>
            <a href={`${siteConfig.mainSiteUrl}/terms`}>Terms</a>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
