import React from 'react';
import { footerStyles as styles } from '../assets/dummyStyles';
import { Link } from "react-router-dom";
import logo from "../assets/logocar.png"; 
import { 
  FaInstagram, 
  FaLinkedinIn, 
  FaTwitter, 
  FaYoutube, 
  FaFacebookF, 
  FaMapMarkedAlt, 
  FaPhone, 
  FaEnvelope 
} from 'react-icons/fa';
import { GiCarKey } from 'react-icons/gi';

const Footer = () => {
  return (
    <footer className={styles.container}>
      {/* Decorative Elements */}
      <div className={styles.topElements}>
        <div className={styles.circle1} />
        <div className={styles.circle2} />
        <div className={styles.roadLine} />
      </div>

      {/* Content */}
      <div className={styles.innerContainer}>
        <div className={styles.grid}>
          
          {/* Brand Section */}
          <div className={styles.brandSection}>
            <Link to='/' className="flex items-center">
              <div className={styles.logoContainer}>
                <img
                  src={logo}
                  alt="logo"
                  className="h-[1rem] w-auto block"
                  style={{ display: 'block', objectFit: "contain" }}
                />
                <span className={styles.logoText}>KARZONE</span>
              </div>
            </Link>

            <p className={styles.description}>
              Premium car rental services with the latest models and exceptional customer service. 
              Drive your dream car today!
            </p>

            {/* Social Icons */}
            <div className={`${styles.socialIconsContainer} flex flex-row gap-4 mt-4`}>
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube].map((Icon, i) => (
                <a href="#" key={i} className={styles.socialIcon}>
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={styles.sectionTitle}>
              Quick Links
              <span className={styles.underline}></span>
            </h3>
            <ul className={styles.linkList}>
              {['Home', 'Cars', 'Contact Us'].map((link, i) => (
                <li key={i}>
                  <a
                    href={
                      link === "Home"
                        ? "/"
                        : link === "Contact Us"
                        ? "/contact"
                        : "/cars"
                    }
                    className={styles.linkItem}
                  >
                    <span className={styles.bullet}></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className={styles.sectionTitle}>
              Contact Us
              <span className={styles.underline}></span>
            </h3>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <FaMapMarkedAlt className={styles.contactIcon} />
                <span>123 Drive Avenue, Auto City, CA 90201</span>
              </li>
              <li className={styles.contactItem}>
                <FaPhone className={styles.contactIcon} />
                <span>+91 9264632993</span>
              </li>
              <li className={styles.contactItem}>
                <FaEnvelope className={styles.contactIcon} />
                <span>info@hexagonservice.com</span>
              </li>
            </ul>

            {/* Working Hours */}
            <div className={styles.hoursContainer}>
              <h4 className={styles.hoursTitle}>Working Hours</h4>
              <div className={styles.hoursText}>
                <p>Monday - Friday: 8:00 AM - 8:00 PM</p>
                <p>Saturday: 9:00 AM - 6:00 PM</p>
                <p>Sunday: 10:00 AM - 4:00 PM</p>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className={styles.sectionTitle}>
              Newsletter
              <span className={styles.underline}></span>
            </h3>
            <p className={styles.newsletterText}>
              Subscribe for special offers and updates
            </p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className={styles.input} 
              />
              <button 
                type="submit" 
                className={`${styles.subscribeButton} flex items-center gap-2`}
              >
                <GiCarKey className="text-lg sm:text-xl" />
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className={styles.copyright}>
          <p>&copy; {new Date().getFullYear()} KARZONE. All rights reserved.</p>
          <p className="mt-3 md:mt-0">
            Designed by{" "}
            <a 
              href="https://www.linkedin.com/in/shiwang-verma-91652633a" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.designerLink}
            >
              Shiwang Verma
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
