import type { Metadata } from 'next';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { absoluteUrl } from '../../../lib/site';

const title = 'TuneStack Privacy Policy | TuneOnus';
const description = 'How TuneStack handles local inventory records, camera access, app security, backups, sharing, and privacy requests.';
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl('/privacy/tunestack') },
  openGraph: { title, description, url: absoluteUrl('/privacy/tunestack') },
  twitter: { title, description },
};

const sections = [
  {
    "title": "Information handled on your device",
    "paragraphs": [
      "TuneStack stores the information you enter or import on your device, including business details, inventory, product photos and barcodes, stock movements, sales, purchases, payments, customer and supplier names and contact details, and app preferences. It uses this information to provide inventory management, transactions, reports, receipts, and backup and restore features. Customer and supplier records are entered or imported by you; the app does not read your device address book.",
      "The current version has no account service or automatic cloud sync. TuneOnus does not receive your local business records through an app-operated backend. The app does not include advertising or analytics SDKs and does not sell your information."
    ]
  },
  {
    "title": "Camera, photos, and files",
    "paragraphs": [
      "With your permission, the camera is used to scan barcodes and take product photos. Selected photos are used for product images. Files you choose may be read to import records or restore backups. You can manage camera and photo permissions in your device settings."
    ]
  },
  {
    "title": "App lock and biometrics",
    "paragraphs": [
      "If you enable a PIN, it is stored using the operating system's secure storage. Biometric and device-security checks are performed by the operating system. TuneStack receives the authentication result, not your fingerprint or face templates. The optional app lock does not encrypt the entire business database or exported files."
    ]
  },
  {
    "title": "Sharing and external services",
    "paragraphs": [
      "When you export or share backups, reports, or receipts, information in the selected file is passed to the app or destination you choose. That destination may process or store it under its own privacy policy. Backups and exports contain business information and should be kept private.",
      "If a product image uses a remote URL, displaying it can send a request, including your IP address and standard connection information, to the image-hosting provider. External links and support email are handled by the browser or email service you choose. If you contact support, TuneOnus receives the email address, message, and attachments you send and uses them to respond and resolve your request. Email providers process those communications to deliver and store them. Support correspondence may be disclosed if required by applicable law."
    ]
  },
  {
    "title": "Retention and deletion",
    "paragraphs": [
      "Local records remain until you delete them using available app controls, clear the app's storage, or uninstall the app. Some transaction history may remain when a customer, supplier, or product is removed. To remove all local business records on Android, clear TuneStack's app storage in device settings. Device and operating-system backups may retain or restore data according to your device settings. Separately exported or shared files must be deleted from their destinations. TuneOnus cannot access or delete copies held on your device or by services you choose.",
      "Support correspondence is retained only as needed to address your request and meet applicable legal obligations. You can request deletion of support correspondence by emailing support@tuneonus.com, subject to those obligations."
    ]
  },
  {
    "title": "Children",
    "paragraphs": [
      "TuneStack is intended for business inventory management and is not directed to children under 13. TuneOnus does not knowingly request personal information from children through the app or support channels. Contact us if you believe a child has sent personal information to support."
    ]
  },
  {
    "title": "Changes and contact",
    "paragraphs": [
      "This policy may be updated when the app's features or data practices change. The revised policy will show a new effective date.",
      "Privacy contact: support@tuneonus.com"
    ]
  }
];

export default function TuneStackPrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main className="container section" style={{ paddingTop: '120px', minHeight: '80vh' }}>
        <article style={{ maxWidth: '760px', margin: '0 auto', padding: '0 1.25rem', overflowWrap: 'anywhere', lineHeight: 1.8 }}>
          <p className="eyebrow">Privacy Policy</p>
          <h1>TuneStack Privacy Policy</h1>
          <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Effective date: 4 November 2026</p>
          <p style={{ marginTop: '1rem' }}>TuneOnus provides TuneStack (Android package: com.tuneonus.tunestack), an inventory and stock management app. This policy explains how the current offline version handles information. For privacy questions, contact <a href="mailto:support@tuneonus.com">support@tuneonus.com</a>.</p>
          {sections.map(({ title, paragraphs }) => (
            <section key={title} style={{ marginTop: '1.75rem' }}>
              <h2>{title}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph} style={{ marginTop: '0.75rem' }}>{paragraph}</p>)}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
