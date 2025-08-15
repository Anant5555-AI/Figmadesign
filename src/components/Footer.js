"use client";
// abhi ye usrna hah client side things still work kr rha h ,same in product 

import Image from "next/image";
import styles from "../styles/Footer.module.css";
// Image paths from public directory
const instagram = "/instagram.jpg";
const pinterest = "/pinterest.jpg";
const visa = "/visa.png";
const mastercard = "/mastercard.png";
  
export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Top Section */}
      <div className={styles['footer-top']}>
        <div className={styles.subscribe}>
          <h4>BE THE FIRST TO KNOW</h4>
          <p>Sign up for updates from mettä muse.</p>
          <input
            type="email"
            placeholder="Enter your e-mail"
            className={styles.input}
          />
          <button>SUBSCRIBE</button>
        </div>

        <div className={styles.contact}>
          <h4>CONTACT US</h4>
          <p>+44 221 133 1330</p>
          <p>customercare@mettamuse.com</p>
          <h4>CURRENCY</h4>
          <p>USD</p>
        </div>
      </div>

      {/* Middle Section */}
      <div className={styles['footer-middle']}>
        <div className={styles['footer-column']}>
          <h4>mettä muse</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Stories</a></li>
            <li><a href="#">Artisans</a></li>
            <li><a href="#">Boutiques</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">EU Compliances Doc</a></li>
          </ul>
        </div>

        <div className={styles['footer-column']}>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Orders & Shipping</a></li>
            <li><a href="#">Join/Login as Seller</a></li>
            <li><a href="#">Payment & Pricing</a></li>
            <li><a href="#">Return & Refunds</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>

        <div className={styles['footer-column']}>
          <h4>Follow Us</h4>
          <div className={styles['social-icons']}>
            <Image src={instagram} alt="Instagram" width={24} height={24} />
            <Image src={pinterest} alt="Pinterest" width={24} height={24} />
          </div>
          <h4>mettä muse ACCEPTS</h4>
          <div className={styles['payment-icons']}>
            <Image src={visa} alt="Visa" width={40} height={24} />
            <Image src={mastercard} alt="Mastercard" width={40} height={24} />
          </div>
        </div>
      </div>

      {/* Bottom Section copyright wala*/}
      <div className={styles['footer-bottom']}>
        Copyright © 2023 mettä muse. All rights reserved.
      </div>
    </footer>
  );
}
