"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate mouse position relative to the center of the screen
      const x = (e.clientX / window.innerWidth - 0.5) * 20; // max 20deg rotation
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <main className={styles.container}>
      {/* Floating Navigation */}
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11 19.93C7.05 19.43 4 16.05 4 12C4 7.95 7.05 4.57 11 4.07V19.93ZM13 4.07C16.95 4.57 20 7.95 20 12C20 16.05 16.95 19.43 13 19.93V4.07Z" fill="#FF6B2C"/>
          </svg>
          Foodwagon
        </div>
        <div className={styles.navLinks}>
          <a href="#" className={styles.navLink}>Home</a>
          <a href="#" className={styles.navLink}>Menu</a>
          <a href="#" className={styles.navLink}>Restaurants</a>
          <a href="#" className={styles.navLink}>Deals</a>
          <a href="#" className={styles.navLink}>About</a>
        </div>
        <div className={styles.navActions}>
          <svg className={styles.searchIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <button className={styles.signIn}>Sign In</button>
          <button className={styles.orderNowBtn}>Order Now</button>
        </div>
      </nav>

      {/* Hero Content */}
      <div className={styles.heroContent}>
        {/* Left Column */}
        <div className={styles.leftColumn}>
          <h1 className={styles.headline}>
            Exceptional food.<br />
            Delivered faster.
          </h1>
          <p className={styles.subheading}>
            Order from top-rated restaurants near you with live tracking and lightning-fast delivery.
          </p>

          {/* Search Card */}
          <div className={styles.searchCard}>
            <div className={styles.searchInputWrapper}>
              <svg className={styles.searchIconSmall} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <input type="text" placeholder="Enter your delivery address" className={styles.searchInput} />
            </div>
            <div className={styles.searchDivider}></div>
            <input type="text" placeholder="Search Food..." className={styles.searchInput} style={{ width: '120px' }} />
            <button className={styles.findFoodBtn}>Find Food</button>
          </div>

          {/* Trust Indicators */}
          <div className={styles.trustIndicators}>
            <div className={styles.stars}>⭐⭐⭐⭐⭐</div>
            <span>4.9 rating</span>
            <div className={styles.dot}></div>
            <span>20k+ reviews</span>
            <div className={styles.dot}></div>
            <span>Delivered in 25 mins average</span>
            <div className={styles.dot}></div>
            <span>1000+ restaurant partners</span>
          </div>

          {/* Alternative CTA Area */}
          <div className={styles.ctaArea}>
            <button className={styles.primaryBtn}>Order Food</button>
            <button className={styles.secondaryBtn}>Browse Menu</button>
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.rightColumn}>
          <div 
            className={styles.scene}
            style={{
              transform: `rotateX(${-mousePosition.y}deg) rotateY(${mousePosition.x}deg)`
            }}
          >
            <img 
              src="/food.png" 
              alt="Premium Food Composition" 
              className={styles.mainVisual}
            />

            {/* Floating Glass Card 1 - Rating */}
            <div className={`${styles.glassCard} ${styles.glassCard1}`}>
              <div className={styles.cardTitle}>
                4.9 <span className={styles.ratingStar}>★</span>
              </div>
              <div className={styles.cardSubtitle}>20k Happy Customers</div>
            </div>

            {/* Floating Glass Card 2 - Live Delivery */}
            <div className={`${styles.glassCard} ${styles.glassCard2}`}>
              <div className={styles.cardTitle}>
                Live Delivery
                <div className={styles.liveIndicator}></div>
              </div>
              <div className={styles.cardSubtitle}>Driver Nearby</div>
              <div className={styles.cardSubtitle} style={{ marginTop: '2px', color: '#111' }}>12 min away</div>
            </div>

            {/* Floating Glass Card 3 - Popular Today */}
            <div className={`${styles.glassCard} ${styles.glassCard3} ${styles.thumbnailCard}`}>
              <div>
                <div className={styles.cardTitle}>Popular Today</div>
                <div className={styles.cardSubtitle} style={{ color: '#111', fontWeight: 600, marginTop: '4px' }}>Chicken Bowl</div>
                <div className={styles.cardSubtitle}>+124 orders</div>
              </div>
              <div style={{ background: '#ECECEC', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                🥗
              </div>
            </div>
          </div>
        </div>

        {/* Category Strip */}
        <div className={styles.categoryStrip}>
          <div className={styles.categoryItem}>
            <span className={styles.categoryIcon}>🍔</span>
            <span className={styles.categoryName}>Burgers</span>
            <span className={styles.categoryCount}>28 items</span>
          </div>
          <div className={styles.categoryItem}>
            <span className={styles.categoryIcon}>🍕</span>
            <span className={styles.categoryName}>Pizza</span>
            <span className={styles.categoryCount}>12 items</span>
          </div>
          <div className={styles.categoryItem}>
            <span className={styles.categoryIcon}>🍜</span>
            <span className={styles.categoryName}>Noodles</span>
            <span className={styles.categoryCount}>25 items</span>
          </div>
          <div className={styles.categoryItem}>
            <span className={styles.categoryIcon}>🥗</span>
            <span className={styles.categoryName}>Healthy</span>
            <span className={styles.categoryCount}>10 items</span>
          </div>
          <div className={styles.categoryItem}>
            <span className={styles.categoryIcon}>🍗</span>
            <span className={styles.categoryName}>BBQ</span>
            <span className={styles.categoryCount}>18 items</span>
          </div>
          <div className={styles.categoryItem}>
            <span className={styles.categoryIcon}>🍰</span>
            <span className={styles.categoryName}>Desserts</span>
            <span className={styles.categoryCount}>22 items</span>
          </div>
          <div className={styles.categoryItem}>
            <span className={styles.categoryIcon}>🥤</span>
            <span className={styles.categoryName}>Drinks</span>
            <span className={styles.categoryCount}>34 items</span>
          </div>
        </div>
      </div>
    </main>
  );
}
