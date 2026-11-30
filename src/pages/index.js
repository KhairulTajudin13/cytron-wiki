import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Layout from '@theme/Layout';
import ProductCards, {kits, software} from '@site/src/components/ProductCards';
import styles from './index.module.css';

const quickLinks = [
  {
    title: 'Get started',
    text: 'Power, first boot and setup for each controller.',
    links: [
      ['PiControl', '/docs/products/iriv-picontrol/getting-started'],
      ['IO Controller', '/docs/products/iriv-io-controller/getting-started'],
      ['SmartHub CM5', '/docs/products/iriv-smarthub-cm5/getting-started'],
      ['EdgeAI CM5', '/docs/products/iriv-edgeai-cm5/getting-started'],
    ],
  },
  {
    title: 'Wiring & I/O',
    text: 'Terminal pinouts, GPIO mapping and wiring rules.',
    links: [
      ['PiControl terminals', '/docs/products/iriv-picontrol/terminal-1'],
      ['IO Controller I/O', '/docs/products/iriv-io-controller/io-reference'],
      ['EdgeAI I/O', '/docs/products/iriv-edgeai-cm5/io-reference'],
    ],
  },
  {
    title: 'Learn & build',
    text: 'Cytron tutorials, Node-RED and AI vision projects.',
    links: [
      ['Node-RED on PiControl', '/docs/products/iriv-picontrol/node-red/'],
      ['IRIV EdgeAI Studio (no-code AI)', '/docs/software/iriv-edgeai-studio/'],
      ['EdgeAI AI Quickstart', '/docs/products/iriv-edgeai-cm5/ai-quickstart'],
      ['All Cytron tutorials', 'https://my.cytron.io/tutorial'],
    ],
  },
  {
    title: 'Fix a problem',
    text: 'Common issues, checks and support contacts.',
    links: [
      ['PiControl', '/docs/products/iriv-picontrol/troubleshooting'],
      ['IO Controller', '/docs/products/iriv-io-controller/troubleshooting'],
      ['SmartHub CM5', '/docs/products/iriv-smarthub-cm5/troubleshooting'],
      ['EdgeAI CM5', '/docs/products/iriv-edgeai-cm5/troubleshooting'],
    ],
  },
];

function Hero({onBrowse}) {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">
          Specs, wiring, setup and troubleshooting for the Cytron IRIV industrial controller series.
        </p>
        <div className={styles.buttons}>
          <a className="button button--secondary button--lg" href="#products" onClick={onBrowse}>
            Browse products
          </a>
          <Link className={clsx("button button--outline button--lg", styles.ghostButton)} href="https://my.cytron.io/tutorial">
            Cytron tutorials
          </Link>
        </div>
        <p className={styles.searchHint}>
          Tip: press <kbd>Ctrl</kbd> + <kbd>K</kbd> to search the whole wiki.
        </p>
      </div>
    </header>
  );
}

export default function Home() {
  const productsRef = useRef(null);
  const [slide, setSlide] = useState(0);
  // These sections can be linked to as /#products, /#kits and /#software, so tell the link checker they exist
  const anchors = useBrokenLinks();
  anchors.collectAnchor('products');
  anchors.collectAnchor('kits');
  anchors.collectAnchor('software');
  // Opening the home page on /#products plays the same slide-in as the Browse products button
  useEffect(() => {
    const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.location.hash === '#products' && !calm) setSlide((n) => n + 1);
  }, []);
  // "Browse products" slides the page down to the product list, and the list slides into place
  const onBrowse = (e) => {
    const el = productsRef.current;
    if (!el) return;
    e.preventDefault();
    const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'start'});
    if (!calm) setSlide((n) => n + 1);
    if (window.history && window.history.replaceState) window.history.replaceState(null, '', '#products');
  };
  return (
    <Layout
      title="Home"
      description="Technical documentation for Cytron IRIV industrial controllers: IRIV PiControl, IO Controller, SmartHub CM5 and EdgeAI CM5.">
      <Hero onBrowse={onBrowse} />
      <main className="container margin-vert--lg">
        <section id="products" ref={productsRef} className={styles.productsSection}>
          <div key={slide} className={slide ? styles.slideDown : undefined}>
            <h2 className={styles.sectionTitle}>Products</h2>
            <ProductCards />
          </div>
        </section>
        <h2 id="kits" className={clsx(styles.sectionTitle, styles.anchored)}>Kits &amp; Solutions</h2>
        <p className={styles.sectionIntro}>Ready-made kits and training bundles built on the IRIV controllers.</p>
        <ProductCards items={kits} />
        <h2 id="software" className={clsx(styles.sectionTitle, styles.anchored)}>Software</h2>
        <p className={styles.sectionIntro}>Cytron software that runs on the IRIV controllers.</p>
        <ProductCards items={software} />
        <h2 className={styles.sectionTitle}>Find what you need</h2>
        <div className={styles.quickGrid}>
          {quickLinks.map((q) => (
            <div key={q.title} className={styles.quickCard}>
              <h3>{q.title}</h3>
              <p>{q.text}</p>
              <ul>
                {q.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>
    </Layout>
  );
}
