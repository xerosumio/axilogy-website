"use client";

import Link from "next/link";
import { showPricing } from "@/lib/site-visibility";
import card from "../components/card-shape.module.css";
import { playClickSound } from "../components/click-sound";
import { useEffect, useRef } from "react";
import { attachArtwork } from "./product-artwork";
import { attachProductLight, drawProductIcons } from "./product-light";
import { attachFeatureConnection } from "./feature-connection";

const playButtonSound = () => playClickSound();

export default function ProductPage() {
  const page = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = page.current;
    if (!main) return;
    drawProductIcons(main);
    const artwork = attachArtwork(main);
    const stopProductLight = attachProductLight(main, artwork.setReflection);
    const stopFeatureConnection = attachFeatureConnection(main);
    return () => {
      stopFeatureConnection?.();
      stopProductLight?.();
      artwork.detach();
    };
  }, []);

  return (
    <main ref={page}>
    <section className="hero" aria-labelledby="cuby-title">
    <h1 id="cuby-title">CUBY<span>AI</span></h1>
    <div className="hardware-scene">
      <canvas className="hardware" width={850} height={680} role="img" aria-label="Illustration of the CUBYAI tower and compact unit joined by a cable on their base"></canvas>
      <canvas className="hardware-light" width={850} height={680} aria-hidden="true"></canvas>
      <canvas className="hardware-front" width={850} height={680} aria-hidden="true"></canvas>
      <button className="hardware-trigger" type="button" aria-label="Send light around the Axilogy triangle" onClick={playButtonSound}></button>
    </div>
    <div className="intro">
      <p>A powerful, in-house AI solution developed by Naton Lab, leveraging the open-source generative AI model, Experience the future of decentralized AI computing.</p>
      <div className="actions">
        <a className="button primary" href="#key-features" onClick={playButtonSound}>Learn More</a>
        {showPricing && <Link className="button secondary" href="/pricing" onClick={playButtonSound}>View Pricing</Link>}
      </div>
    </div>
    </section>

    <canvas className="feature-connection" width={1} height={1} aria-hidden="true"></canvas>

    <section className="feature-zone section-width" id="key-features" aria-labelledby="feature-title">
      <div className="feature-heading">
        <h2 id="feature-title"><span>Key</span> Features</h2>
        <div className="feature-trace" aria-hidden="true"></div>
      </div>
      <ul className="details-grid feature-list">
        <li className="detail-cell trace-card"><canvas width={32} height={32} data-icon="processor" aria-hidden="true"></canvas><div><h3>Decentralized AI</h3>
<p>Runs on a compact mini-PC, allowing complete control over AI operations and data security.</p></div></li>
<li className="detail-cell"><canvas width={32} height={32} data-icon="document" aria-hidden="true"></canvas><div><h3>Text Generation</h3>
<p>Create high-quality content, such as articles, marketing copy, and creative writing.</p></div></li>
<li className="detail-cell"><canvas width={32} height={32} data-icon="chart" aria-hidden="true"></canvas><div><h3>Data Analysis</h3>
<p>Analyze and extract key information from documents, improving efficiency and accuracy.</p></div></li>
<li className="detail-cell"><canvas width={32} height={32} data-icon="image" aria-hidden="true"></canvas><div><h3>Image Generation</h3>
<p>Create simple images and visuals to support content marketing and design needs.</p></div></li>
<li className="detail-cell"><canvas width={32} height={32} data-icon="workflow" aria-hidden="true"></canvas><div><h3>Easy-to-Use</h3>
<p>Designed to be user-friendly and easy to integrate into existing business workflows.</p></div></li>
<li className="detail-cell"><canvas width={32} height={32} data-icon="scalable" aria-hidden="true"></canvas><div><h3>Scalable and Customizable</h3>
<p>Easily scaled to meet evolving needs and customized to specific requirements.</p></div></li>
      </ul>
    </section>

    <section className="benefit-zone section-width" aria-labelledby="benefit-title">
      <h2 id="benefit-title">Benefits</h2>
      <div className="benefit-layout">
        <div className={`privacy-block ${card.frame}`}>
          <canvas width={156} height={138} data-icon="privacy" aria-hidden="true"></canvas>
          <div className="privacy-content">
            <div><h3>Improved Data Security</h3>
<p>Protect sensitive data and maintain full control over your information.</p></div>
<div><h3>Offline Capability</h3>
<p>Operate completely offline without internet dependency, ensuring maximum data privacy and security.</p></div>
          </div>
        </div>
        <ul className="details-grid benefit-list">
          <li className="detail-cell"><div><h3>Enhanced Productivity</h3>
<p>Automate tasks, streamline workflows, and increase efficiency.</p></div></li>
<li className="detail-cell"><div><h3>Increased Creativity</h3>
<p>Unlock new creative possibilities with AI-powered content generation.</p></div></li>
<li className="detail-cell"><div><h3>Cost-Effectiveness</h3>
<p>Eliminate the need for expensive cloud subscriptions and reduce operational expenses.</p></div></li>
<li className="detail-cell"><div><h3>Competitive Advantage</h3>
<p>Gain a competitive edge by leveraging the power of AI within your own infrastructure.</p></div></li>
        </ul>
      </div>
    </section>

    <section className="contact-zone section-width" aria-labelledby="contact-title">
      <h2 id="contact-title">Ready to Empower Your Business with AI?</h2>
      <div className="contact-intro">
        <p>CubyAI empowers businesses to harness the power of AI while maintaining data security and control. It's a valuable tool for companies looking to enhance their operations, improve efficiency, and unlock new opportunities in the age of AI.</p>
        <Link className="button primary trace-contact" href="/contact" onClick={playButtonSound}>Contact Us for More Information</Link>
      </div>
    </section>

    </main>
  );
}
