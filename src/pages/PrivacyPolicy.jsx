import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './PolicyPages.css';

const PrivacyPolicy = () => {
  const effectiveDate = 'January 1, 2024';
  const companyName = 'Promet ADS';
  const websiteUrl = 'prometads.com';
  const contactEmail = 'privacy@prometads.com';

  return (
    <>
      <Header />
      <div className="legal-page">
        <div className="container">
          <h1>Privacy Policy</h1>
          
          <p className="effective-date">Effective Date: {effectiveDate}</p>
          
          <p>Your privacy is important to us. It is {companyName}'s policy to respect your privacy and comply with any applicable law and regulation regarding any personal information we may collect about you, including across our website, {websiteUrl}, and other sites we own and operate.</p>
          
          <p>Personal information is any information about you which can be used to identify you. This includes information about you as a person (such as name, address, and date of birth), your devices, payment details, and even information about how you use a website or online service.</p>
          
          <p>In the event our site contains links to third-party sites and services, please be aware that those sites and services have their own privacy policies. After following a link to any third-party content, you should read their posted privacy policy information about how they collect and use personal information. This Privacy Policy does not apply to any of your activities after you leave our site.</p>
          
          <p>This policy is effective as of {effectiveDate}.</p>
          
          <h2>Information We Collect</h2>
          <p>Information we collect falls into one of two categories: "voluntarily provided" information and "automatically collected" information.</p>
          <p>"Voluntarily provided" information refers to any information you knowingly and actively provide us when using or participating in any of our services and promotions.</p>
          <p>"Automatically collected" information refers to any information automatically sent by your devices in the course of accessing our products and services.</p>
          
          <h2>Log Data</h2>
          <p>When you visit our website, our servers may automatically log the standard data provided by your web browser. It may include your device's Internet Protocol (IP) address, your browser type and version, the pages you visit, the time and date of your visit, the time spent on each page, and other details about your visit.</p>
          
          <h2>Device Data</h2>
          <p>When you visit our website or interact with our services, we may automatically collect data about your device, such as:</p>
          <ul>
            <li>Device type</li>
            <li>Operating system</li>
            <li>Unique device identifiers</li>
          </ul>
          
          <h2>Personal Information</h2>
          <p>We may ask for personal information — for example, when you submit content to us or when you contact us — which may include one or more of the following:</p>
          <ul>
            <li>Name</li>
            <li>Email</li>
            <li>Social media profiles</li>
            <li>Phone/mobile number</li>
            <li>Home/mailing address</li>
          </ul>
          
          <h2>Security of Your Personal Information</h2>
          <p>When we collect and process personal information, and while we retain this information, we will protect it within commercially acceptable means to prevent loss and theft, as well as unauthorized access, disclosure, copying, use or modification.</p>
          
          <h2>Children's Privacy</h2>
          <p>We do not aim any of our products or services directly at children under the age of 13 and we do not knowingly collect personal information about children under 13.</p>
          
          <h2>Use of Cookies</h2>
          <p>We use "cookies" to collect information about you and your activity across our site. A cookie is a small piece of data that our website stores on your computer, and accesses each time you visit, so we can understand how you use our site. This helps us serve you content based on preferences you have specified. Please refer to our Cookie Policy for more information.</p>
          
          <h2>Changes to This Policy</h2>
          <p>At our discretion, we may change our privacy policy to reflect updates to our business processes, current acceptable practices, or legislative or regulatory changes. If we decide to change this privacy policy, we will post the changes here at the same link by which you are accessing this privacy policy.</p>
          
          <h2>Contact Us</h2>
          <p>For any questions or concerns regarding your privacy, you may contact us using the following details:</p>
          <div className="contact-info">
            <p>{companyName} Privacy Team</p>
            <p>Email: {contactEmail}</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;