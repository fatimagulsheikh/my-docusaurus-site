import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>

        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Docusaurus Tutorial - 5min ⏱️
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Fatima’s official Docusaurus website">

      <HomepageHeader />

      <main>
        <HomepageFeatures />

        {/* ⭐ Intro Section */}
        <section
          style={{
            padding: "50px",
            maxWidth: "900px",
            margin: "auto",
            lineHeight: "1.9",
          }}
        >
          <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
            🌸 Welcome to Fatima’s Learning Journey
          </h2>

          <p>
            Assalamu Alaikum! My name is <strong>Fatima</strong>, and this
            website represents my journey towards becoming a skilled and confident
            web developer. I love learning new technologies, solving problems, and
            creating modern websites.
          </p>

          <h3>
            MERN Stack Developer | Agentic AI | Certified in Frontend Developer | React Developer | Next.js Developer🌸.
          </h3>
        </section>

        {/* ⭐ Skills Section */}
        <section
          style={{
            background: "#f7f7f7",
            padding: "50px",
            marginTop: "40px",
          }}
        >
          <h2 style={{ textAlign: "center", fontSize: "30px", marginBottom: "30px" }}>
            💻 My Skills
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
              maxWidth: "900px",
              margin: "auto",
            }}
          >
            <div style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}>
              MERN Stack Developer 
            </div>

            <div style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}>
              Certified in Frontend Developer
            </div>

            <div style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}>
             Agentic AI
             </div>

            <div style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}>
              UI/UX Designing
            </div>
          </div>
        </section>

        {/* ⭐ Social Media Section */}
        <section style={{ padding: "40px", textAlign: "center" }}>
          <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>
            🌐 Connect With Me
          </h2>

          <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
            <a href="#https://www.instagram.com/fatimagul_sheikh/" className="button button--secondary">Instagram</a>
            <a href="#https://www.facebook.com/fatimagull.sheikh/" className="button button--secondary">Facebook</a>
            <a href="#https://www.linkedin.com/in/fatima-raees-4748402b9/" className="button button--secondary">LinkedIn</a>
          </div>
        </section>
      </main>
    </Layout>
  );
}

