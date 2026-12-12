import { apps } from '../../content/apps';
import ProductCard from '../apps/ProductCard';
import WebProductCard from '../apps/WebProductCard';

export default function LiveProducts() {
  return (
    <section id="apps" className="section" aria-labelledby="live-products-title">
      <div className="container">
        <h2 id="live-products-title">Our live apps</h2>
        <p className="subtitle" style={{ marginLeft: 0 }}>Built by TuneOnus. Mobile apps on Google Play, plus the OnusSync web platform.</p>
        {apps.map((app) => <ProductCard key={app.slug} app={app} />)}
        <WebProductCard />
      </div>
    </section>
  );
}
