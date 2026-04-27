import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [longUrl, setLongUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [resultMsg, setResultMsg] = useState('');

  const generateShortCode = () => Math.random().toString(36).substring(2, 7);

  const handleShorten = (e) => {
    e.preventDefault();
    if (!longUrl) {
      alert('Please enter a URL');
      return;
    }

    let shortCode = '';
    if (customAlias) {
      if (customAlias.length < 5) {
        alert('Alias must be at least 5 characters');
        return;
      }
      if (localStorage.getItem(customAlias)) {
        alert('This alias already exists. Please choose another.');
        return;
      }
      shortCode = customAlias;
    } else {
      let code;
      do { code = generateShortCode(); } while (localStorage.getItem(code));
      shortCode = code;
    }

    localStorage.setItem(shortCode, longUrl);
    const newShortUrl = `${window.location.origin}/?${shortCode}`;
    setResultMsg(newShortUrl);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = window.location.search.slice(1);
    if (code) {
      const originalUrl = localStorage.getItem(code);
      if (originalUrl) window.location.href = originalUrl;
    }
  }, []);

  return (
    <div className="App">
      <nav className="navbar">
        <div className="logo"><img src="/logo.png" alt="TinyURL Logo" /></div>
        <ul className="nav-links">
          <li><a href="#">Plans</a></li>
          <li><a href="#">Features</a></li>
          <li><a href="#">Domains</a></li>
          <li><a href="#">Resources</a></li>
        </ul>
        <div className="nav-auth">
          <a href="#" className="login">Log In</a>
          <a href="#" className="signup-btn">Sign Up</a>
        </div>
      </nav>

      <section className="hero-section">
        <div className="container">
          <div className="hero-left">
            <h1>URL Shortener, Branded Short Links & Analytics</h1>
            <p className="hero-subtitle">Welcome to the original link shortener — simplifying the Internet through the power of the URL since 2002.</p>
            <p className="hero-description">You can use branded domains for fully custom links, track link analytics, and enjoy other powerful features with our paid plans.</p>
            <div className="hero-buttons">
              <a href="#" className="btn-white">View Plans</a>
              <a href="#" className="btn-teal">Create Free Account</a>
            </div>
          </div>
          <div className="hero-right">
            <div className="shorten-card">
              <div className="card-tabs"><div className="tab active"><i className="fa-solid fa-link"></i> Shorten a Link</div></div>
              <div className="card-body">
                <form onSubmit={handleShorten}>
                  <div className="input-group">
                    <label><i className="fa-solid fa-paper-plane"></i> Long URL <span>*</span></label>
                    <input type="text" placeholder="Paste long URL here" value={longUrl} onChange={(e) => setLongUrl(e.target.value)} />
                  </div>
                  <div className="row">
                    <div className="input-group">
                      <label><i className="fa-solid fa-globe"></i> Domain</label>
                      <select><option>tinyurl.com</option></select>
                    </div>
                    <span className="separator">/</span>
                    <div className="input-group">
                      <label><i className="fa-solid fa-pen"></i> Alias (optional)</label>
                      <input type="text" placeholder="Add alias here" value={customAlias} onChange={(e) => setCustomAlias(e.target.value)} />
                      <small>Must be at least 5 characters</small>
                    </div>
                  </div>
                  <button type="submit" className="shorten-btn">Shorten Link</button>
                </form>
                {resultMsg && (
  <p id="result">
    Short URL: <a href={resultMsg} target="_blank" rel="noreferrer">{resultMsg}</a>
  </p>
)}
                <p className="terms">By clicking Shorten Link, you agree with our <a href="#">Terms of Service</a>, <a href="#">Privacy Policy</a>, and <a href="#">Use of Cookies</a>.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="plans-section">
        <div className="plans-container">
          <h2 className="plans-title">TinyURL Plans Include:</h2>
          <div className="features-grid">
            <div className="feature-item"><h3>Detailed Link Analytics</h3><p>Stay on top of your links' performance and get insights into the clicks you earn and people you reach.</p><img src="/analytics.png" alt="Analytics" /></div>
            <div className="feature-item"><h3>Fully Branded Domains</h3><p>Customize every part of your links with branded domains — say goodbye to default link shortening!</p><img src="/branded.png" alt="Branded" /></div>
            <div className="feature-item"><h3>Bulk Short URLs</h3><p>Scale your communications with our API, and create thousands of unique short links in the blink of an eye.</p><img src="/bulk.png" alt="Bulk" /></div>
            <div className="feature-item"><h3>Link Management</h3><p>Take full control of your links: search, edit, and manage thousands at a time from a convenient dashboard.</p><img src="/management.png" alt="Management" /></div>
          </div>
        </div>
      </section>

      <section className="info-section">
        <div className="info-left"><video autoPlay muted loop className="promo-video"><source src="/video1.mp4" type="video/mp4" /></video></div>
        <div className="info-right">
          <h2>Link Shortening Done Quick and Easy</h2>
          <p>Our URL shortener is not only among the first-ever link shorteners on the Internet — it's the best out there.</p>
          <p>Shorten links for social media, blogs, SMS, emails, ads, and almost anything both off- and online.</p>
          <p>Wave goodbye to long, clunky links and give your audiences the experiences they deserve!</p>
          <div className="info-buttons"><a href="#" className="btn-white">View Plans</a><a href="#" className="btn-dark">Contact Sales</a></div>
        </div>
      </section>

      <section className="solutions-section">
        <div className="solutions-header"><h2>Your One-Stop Solution for Branding and Managing Links</h2><p>We offer a comprehensive suite of premium features to allow users to brand and manage links conveniently and confidently.</p><a href="#" className="view-plans-btn">View Plans</a></div>
        <div className="solutions-grid">
          <div className="side-col"><div className="solution-item highlighted"><h3>Unlimited Tracked Clicks</h3><p>We don't believe in making you suffer for your success: track as many clicks as you earn with our Pro plans!</p></div><div className="solution-item"><h3>Detailed Link Analytics</h3><p>Get actionable, detailed insights...</p></div><div className="solution-item"><h3>Branded Domains</h3><p>Links shortened using your own custom domain are more professional...</p></div></div>
          <div className="center-col"><img src="/laptop-rocket.png" alt="Dashboard" /></div>
          <div className="side-col"><div className="solution-item"><h3>Fully Custom Links</h3><p>Create short links that put your brand front-and-center!</p></div><div className="solution-item"><h3>Bulk Short URLs</h3><p>Need tons of unique, rule-based links quickly? Shorten several links in a single go.</p></div><div className="solution-item"><h3>Link Management</h3><p>Worried about finding one or two essential links in a tide of thousands? We solve that.</p></div></div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-left"><h2>Transforming the Digital Landscape Since ‘02</h2><p className="stats-desc">TinyURL has created billions of short links for marketers, influencers, small business owners, and large businesses.</p><div className="stats-grid"><div className="stat-row"><span className="stat-number">Billions</span><span className="stat-text">of redirects per month</span></div><div className="stat-row"><span className="stat-number">24 years</span><span className="stat-text">of shortening URLs</span></div><div className="stat-row"><span className="stat-number">31,310,989,904</span><span className="stat-text">TinyURLs created</span></div></div></div>
        <div className="stats-right"><video autoPlay muted loop className="promo-video"><source src="/video2.mp4" type="video/mp4" /></video></div>
      </section>

      <section className="faq-section">
        <div className="faq-container"><div className="faq-title"><h2>Frequently Asked Questions</h2></div><div className="faq-questions"><details><summary>What Is a URL Shortener? <i className="fa-solid fa-chevron-down"></i></summary><div className="answer"><p>A URL shortener is a tool that creates a short, unique URL that redirects to the specific long URL of your choice.</p></div></details><details><summary>How Does a URL Shortener Work? <i className="fa-solid fa-chevron-down"></i></summary><div className="answer"><p>When you click a short link, your browser sends a request to our servers. We then look up the long URL associated with that short link and send you there instantly.</p></div></details><details><summary>What Are the Benefits of Using a Short URL? <i className="fa-solid fa-chevron-down"></i></summary><div className="answer"><p>Short URLs take up less space, look much cleaner in professional communications, and allow you to track how many people are clicking your links.</p></div></details><details><summary>What Is a Custom URL Shortener? <i className="fa-solid fa-chevron-down"></i></summary><div className="answer"><p>A custom shortener allows you to use your own brand name (like yourbrand.co) instead of tinyurl.com, giving your links more trust and authority.</p></div></details></div></div>
      </section>

      <section className="cta-section"><div className="cta-container"><h2>Ready for Shorter, Smarter Links?</h2><p>Transform a long link into a short, trackable one using our platform. Create a free account or subscribe to a paid plan today!</p><div className="cta-buttons"><a href="#" className="btn-white">View Plans</a><a href="#" className="btn-teal">Create Free Account</a></div></div></section>

      <footer className="main-footer"><div className="footer-container"><div className="footer-col"><h4>Features</h4><ul><li><a href="#">Link Editor</a></li><li><a href="#">Link Management</a></li><li><a href="#">Branded Links</a></li><li><a href="#">Short URL Tracking</a></li><li><a href="#">QR Code Generator</a></li><li><a href="#">Short URL API</a></li></ul></div><div className="footer-col"><h4>Resources</h4><ul><li><a href="#">Blog</a></li><li><a href="#">For Developers</a></li><li><a href="#">Our Proven Process</a></li><li><a href="#">About Us</a></li></ul></div><div className="footer-col"><h4>Contact Us</h4><ul><li><a href="#">Help Desk</a></li><li><a href="#">Contact Sales</a></li><li><a href="#">Contact Support</a></li><li><a href="#">Report Abuse</a></li></ul></div><div className="footer-col legal-col"><h4>Legal</h4><ul><li><a href="#">Terms of Service</a></li><li><a href="#">Privacy Policy</a></li><li><a href="#">Cookie Policy</a></li><li><a href="#">Accessibility Statement</a></li><li><a href="#">Privacy Manager</a></li></ul><div className="footer-brand"><img src="/logo.png" alt="Logo" className="footer-logo" /><p className="copyright">&copy; 2026 TinyURL LLC<br />All Rights Reserved</p></div></div></div></footer>
    </div>
  );
}

export default App;