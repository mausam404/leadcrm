import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="tagline">
        🚀 Stop Juggling Tabs. Start Closing Deals.
      </div>

      <h1>
        LinkedIn Leads, Instantly <span className="highlight">Synced.</span>
      </h1>

      <p className="description">
        LeadCRM embeds your CRM directly into LinkedIn, automating prospect
        syncing and data enrichment in one click.
      </p>

      <div className="integration-box">
        <span>Works with</span>
        <button className="hubspot-btn">HubSpot</button>
        <span>& more</span>
      </div>

      <div className="ratings">
        <div>⭐ ⭐ ⭐ ⭐ ⭐ 5/5</div>
        <div>⭐ ⭐ ⭐ ⭐ ⭐ 5/5</div>
      </div>

      <div className="cta-buttons">
        <button className="btn-dark">Available in Chrome Web Store</button>
        <button className="btn-green">Get Your Account Now!</button>
      </div>
    </section>
  );
};

export default Hero;
