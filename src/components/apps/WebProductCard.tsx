import Link from 'next/link';
import Image from 'next/image';
import { Card } from '../ui/Card';
import { ButtonLink } from '../ui/ButtonLink';
import { onusSync as product } from '../../content/onussync';
import styles from './Product.module.css';

/** Product card for web platforms (no app-store listing), styled like ProductCard. */
export default function WebProductCard({ showcase = false }: { showcase?: boolean }) {
  return (
    <article aria-labelledby={`product-${product.slug}`}>
      <Card className={showcase ? `${styles.productCard} ${styles.showcaseCard}` : styles.productCard}>
        <div>
          <p className={styles.label}>Web platform · {product.category}</p>
          <div className={styles.identity}>
            <Image src={product.icon} alt={`${product.name} logo`} width={72} height={72} className={styles.appIcon} />
            <h2 id={`product-${product.slug}`}>{product.name}</h2>
          </div>
          <p className={styles.brand}>By {product.brand}</p>
          <p className={styles.description}>{product.description}</p>
          <ul className={styles.featureTags} aria-label={`${product.name} features`}>
            {product.features.slice(0, 5).map((feature) => <li key={feature.title}>{feature.title}</li>)}
          </ul>
        </div>
        <div className={styles.actions}>
          <ButtonLink href={product.demoUrl} external>Explore Live Demo</ButtonLink>
          <Link href={product.detailsPath} className={styles.textLink}>Explore {product.name} →</Link>
        </div>
      </Card>
    </article>
  );
}
