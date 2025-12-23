import React, { useState } from 'react';
import styles from '../styles/NewPage.module.css';
import Head from 'next/head';
import Image from 'next/image';

const Contact = () => {
  const [showNewDesign, setShowNewDesign] = useState(false);

  const toggleDesign = () => {
    setShowNewDesign(!showNewDesign);
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Contact Us</title>
        <meta name="description" content="Contact us page" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <Image
            src="/doremon.png"
            alt="Doremon"
            width={200}
            height={200}
            style={{ objectFit: 'contain' }}
          />
        </div>

        <h1 className={styles.title}>
          Contact Page
        </h1>

        <p className={styles.description}>
          Get in touch with us!
        </p>

        <button onClick={toggleDesign} className={styles.button}>
          {showNewDesign ? 'Show Original Design' : 'Show New Design'}
        </button>

        {showNewDesign ? (
          <div className={styles.card}>
            <h2>Contact Information</h2>
            <p>Email: contact@example.com</p>
            <p>Phone: +1-555-123-4567</p>
            <p>Address: 123 Main Street, Anytown, USA</p>

            <form className={styles.form}>
              <label htmlFor="name">Name:</label>
              <input type="text" id="name" name="name" required />

              <label htmlFor="email">Email:</label>
              <input type="email" id="email" name="email" required />

              <label htmlFor="message">Message:</label>
              <textarea id="message" name="message" rows="4" required></textarea>

              <button type="submit" className={styles.submitButton}>Send Message</button>
            </form>
          </div>
        ) : (
          <div className={styles.card}>
            <h2>Original Contact Page</h2>
            <p>This is the original content for the Contact page.  You can reach us via email or phone.</p>
            <p>Email: old_contact@example.com</p>
            <p>Phone: +1-555-987-6543</p>
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        <a
          href="https://vercel.com?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by{' '}
          <span className={styles.logo}>
            Vercel
          </span>
        </a>
      </footer>
    </div>
  );
};

export default Contact;