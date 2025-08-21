import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './PolicyPages.css';

const ReturnsPolicy = () => {
  const lastUpdated = 'January 1, 2024';
  const companyName = 'Promet ADS';
  const contactEmail = 'support@prometads.com';

  return (
    <>
      <Header />
      <div className="legal-page">
        <div className="container">
          <h1>Returns Policy</h1>
          
          <p className="last-updated">Last Updated: {lastUpdated}</p>
          
          <p>We understand that there may be situations where you need to request a refund or return for our advertising analytics services. We aim to make the returns process as simple and transparent as possible.</p>
          
          <h2>Digital Services Returns</h2>
          <p>As we provide digital advertising analytics services including campaign tracking and data solutions, our returns policy differs from traditional physical product returns:</p>
          
          <h3>Eligible for Refund</h3>
          <ul>
            <li>Service not delivered within the promised timeframe</li>
            <li>Technical errors preventing service activation</li>
            <li>Duplicate purchases made in error</li>
            <li>Incorrect service type purchased (if reported within 24 hours)</li>
            <li>Service quality issues that cannot be resolved</li>
          </ul>
          
          <h3>Not Eligible for Refund</h3>
          <ul>
            <li>Services that have been fully consumed or activated</li>
            <li>Change of mind after service activation</li>
            <li>Services purchased more than 30 days ago</li>
            <li>Issues caused by third-party advertising platforms beyond our control</li>
          </ul>
          
          <h2>Return Process</h2>
          <p>To request a refund or report an issue with your service:</p>
          <ol>
            <li>Contact our support team at {contactEmail} within 30 days of purchase</li>
            <li>Provide your order number and detailed explanation of the issue</li>
            <li>Include any relevant screenshots or error messages</li>
            <li>Our team will review your request within 24-48 hours</li>
          </ol>
          
          <h2>Refund Processing</h2>
          <p>Once your refund request is approved:</p>
          <ul>
            <li>Refunds will be processed to the original payment method</li>
            <li>Processing time is typically 5-10 business days</li>
            <li>You will receive a confirmation email once the refund is initiated</li>
            <li>Bank processing times may vary depending on your financial institution</li>
          </ul>
          
          <h2>Service Credits</h2>
          <p>In some cases, we may offer service credits instead of refunds:</p>
          <ul>
            <li>Credits can be applied to future purchases</li>
            <li>Credits do not expire and are transferable</li>
            <li>Credits may be offered at a higher value than the refund amount</li>
          </ul>
          
          <h2>Dispute Resolution</h2>
          <p>If you're not satisfied with our resolution:</p>
          <ol>
            <li>Request escalation to a senior support manager</li>
            <li>Provide additional documentation if needed</li>
            <li>Allow 3-5 business days for review</li>
            <li>Final decisions will be communicated via email</li>
          </ol>
          
          <h2>Contact Us</h2>
          <p>For questions about our returns policy or to initiate a return:</p>
          <div className="contact-info">
            <p>{companyName} Support Team</p>
            <p>Email: {contactEmail}</p>
            <p>Response Time: Within 24 hours during business days</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ReturnsPolicy;