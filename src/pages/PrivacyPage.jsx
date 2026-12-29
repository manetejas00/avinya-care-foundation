import React from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';

const PrivacyPage = () => {
  return (
    <main>
      <section className="py-6 bg-light">
        <Container>
          <SectionTag>Privacy Policy</SectionTag>
          <SectionTitle>Privacy Policy</SectionTitle>
          <SectionSubtitle>
            Last updated: December 2026
          </SectionSubtitle>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <SectionData id="introduction">
            <h3 className="mb-3">Introduction</h3>
            <p>
              AvinyaCareFoundation ("we," "us," or "our") respects the privacy of all visitors to our website. This privacy policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>
          </SectionData>

          <SectionData id="information-collection">
            <h3 className="mb-3">Information We Collect</h3>
            <ul className="list-unstyled small text-secondary">
              <li><strong>Personal Data:</strong> Name, email address, phone number, mailing address, and other contact information voluntarily provided through our forms.</li>
              <li><strong>Usage Data:</strong> Information about how you access and use our website, including page views, time spent on pages, and referral sources.</li>
              <li><strong>Cookies & Tracking:</strong> Standard web technologies that collect information about your browsing behavior and preferences.</li>
              <li><strong>Financial Data:</strong> Donation information and payment details processed securely through our payment partners.</li>
            </ul>
          </SectionData>

          <SectionData id="how-we-use-information">
            <h3 className="mb-3">How We Use Your Information</h3>
            <ul className="list-unstyled small text-secondary">
              <li>To process donations and provide tax receipts (80G certification)</li>
              <li>To communicate about our programs, events, and health initiatives</li>
              <li>To improve our website and services based on usage patterns</li>
              <li>To respond to inquiries and provide customer support</li>
              <li>To comply with legal obligations and protect our rights</li>
            </ul>
          </SectionData>

          <SectionData id="data-sharing">
            <h3 className="mb-3">Data Sharing</h3>
            <p className="mb-3">
              We do not sell your personal information to third parties. We may share data with:
            </p>
            <ul className="list-unstyled small text-secondary">
              <li>Trusted service providers who assist with website operations, donations processing, and email marketing, under strict confidentiality agreements.</li>
              <li>Legal authorities if required by law or to protect the rights, property, or safety of AvinyaCareFoundation or its users.</li>
              <li>With your explicit consent when you specifically request a service or communication.</li>
            </ul>
          </SectionData>

          <SectionData id="data-security">
            <h3 className="mb-3">Data Security</h3>
            <p className="mb-3">
              We implement appropriate data security measures and follow industry best practices to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of electronic transmission or storage is 100% secure.
            </p>
          </SectionData>

          <SectionData id="your-rights">
            <h3 className="mb-3">Your Data Rights</h3>
            <ul className="list-unstyled small text-secondary">
              <li>Access: You may request a copy of the personal data we hold about you.</li>
              <li>Correction: You may request that we correct inaccurate information.</li>
              <li>Deletion: You may request that we delete your personal data, subject to legal requirements.</li>
              <li>Objection: You may object to the processing of your personal data.</li>
              <li>Consent withdrawal: You may withdraw any consent given for data processing at any time.</li>
            </ul>
          </SectionData>

          <SectionData id="cookies">
            <h3 className="mb-3">Cookies</h3>
            <p className="mb-3">
              Our website uses cookies to enhance your browsing experience. You can disable cookies in your browser settings, but this may affect some functionality of our website.
            </p>
          </SectionData>

          <SectionData id="changes">
            <h3 className="mb-3">Changes to This Policy</h3>
            <p className="mb-3">
              We may update our privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page. You are advised to review this privacy policy periodically for any changes.
            </p>
          </SectionData>

          <SectionData id="contact">
            <h3 className="mb-3">Contact Us</h3>
            <p className="mb-0">
              If you have questions or comments about this privacy policy, please contact us at:
            </p>
            <p className="mt-2 small text-secondary">
              📧 info@avinyacarefoundation.org<br />
              📞 +91-7447441116<br />
              📍 210, Global Plaza, Global City, Virar West
            </p>
          </SectionData>
        </Container>
      </section>
    </main>
  );
};

export default PrivacyPage;