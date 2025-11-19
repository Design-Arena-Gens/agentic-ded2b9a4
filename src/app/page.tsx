import Link from 'next/link';
import styles from './page.module.css';
import {ResonanceCard} from './components/ResonanceCard';

const navLinks = [
  {label: 'Pulse', href: '#pulse'},
  {label: 'Spectrum', href: '#spectrum'},
  {label: 'Archive', href: '#archive'}
];

const spectrum = [
  {title: 'Δ Phase', description: 'Infinitesimal deviations coalesce into shimmering gradients.'},
  {title: 'Σ Harmonics', description: 'Each tone folds back on itself, sculpting a resilient drone.'},
  {title: 'Ω Cutoff', description: 'Silence surfaces as a geometric boundary between eras.'}
];

const archive = [
  {year: '2081', detail: 'First recorded occurrence of the KÑÑ oscillation in deep orbit.'},
  {year: '2084', detail: 'Collective composers translate KÑÑ into a multi-sensory atlas.'},
  {year: '2090', detail: 'Cultural councils recognize KÑÑ as a trans-linguistic resonance.'}
];

export default function Home() {
  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <span className={styles.logo}>KÑÑ</span>
        <nav>
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.tagline}>An ambient lexicon for the in-between.</p>
          <h1>Decode the spectral imprint of KÑÑ.</h1>
          <p className={styles.description}>
            KÑÑ is a resonance without a single origin point. It is an emergent pulse captured by
            sensors across parallel habitats, bending time signatures into cascading motion.
          </p>
          <a className={styles.cta} href="#spectrum">
            Enter the Frequency
          </a>
        </div>
        <div id="pulse">
          <ResonanceCard />
        </div>
      </section>

      <section id="spectrum" className={styles.splitSection}>
        <div className={styles.sectionTitle}>
          <h2>Spectrum Layers</h2>
          <p>
            Tune in to the three cascading layers that keep the signal coherent even as it shifts
            through multiple dimensions.
          </p>
        </div>
        <div className={styles.grid}>
          {spectrum.map((item) => (
            <article key={item.title} className={styles.card}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="archive" className={styles.archive}>
        <h2>Archive Fragments</h2>
        <ul>
          {archive.map((entry) => (
            <li key={entry.year}>
              <span className={styles.archiveYear}>{entry.year}</span>
              <span>{entry.detail}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className={styles.footer}>
        <span>KÑÑ Resonance Node • 2099</span>
        <span>
          <a href="https://vercel.com" rel="noreferrer" target="_blank">
            Powered by Vercel
          </a>
        </span>
      </footer>
    </main>
  );
}
