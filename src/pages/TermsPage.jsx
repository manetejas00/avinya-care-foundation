import React from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';

const TermsPage = () => {
  return (
    <main>
      <section className="py-6 bg-light">
        <Container>
          <SectionTag>Terms & Conditions</SectionTag>
          <SectionTitle>Terms & Conditions</SectionTitle>
          <SectionSubtitle>
            Last updated: December 2026
          </SectionSubtitle>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <SectionData id="acceptance">
            <h3 className="mb-3">Acceptance of Terms</h3>
            <p>
              By accessing and using the AvinyaCareFoundation website, you accept and agree to be bound by the terms of this agreement. This agreement applies to all visitors, users, and others who access or use the website.
            </p>
          </SectionData>

          <SectionData id="use-of-website">
            <h3 className="mb-3">Use of Website</h3>
            <p className="mb-3">
              You agree to use the website for lawful purposes only. You are prohibited from using the website in any manner that violates any local, state, national, or international law or regulation.
            </p>
            <ul className="list-unstyled small text-secondary">
              <li>Submitting false or fraudulent information through any form on the website.</li>
              <li>Attempting to gain unauthorized access to any portion of the website.</li>
              <li>Using the website to collect or harvest information about other users.</li>
              <li>Violating any intellectual property rights through the website.</li>
            </ul>
          </SectionData>

          <SectionData id="donations">
            <h3 className="mb-3">Donations</h3>
            <p className="mb-3">
              All donations made through the AvinyaCareFoundation website are final and non-refundable. We reserve the right to modify our donation policies at any time. Donations are used to support our mission of providing accessible healthcare services to underserved communities.
            </p>
            <p className="small text-secondary">
              Donations to AvinyaCareFoundation are eligible for tax exemption under Section 80G of the Income Tax Act.
            </p>
          </SectionData>

          <SectionData id="intellectual-property">
            <h3 className="mb-3">Intellectual Property</h3>
            <p className="mb-3">
              All content included on this website, such as text, graphics, logos, button icons, images, audio clips, digital downloads, and software, is the property of AvinyaCareFoundation or its content suppliers and is protected by international copyright laws.
            </p>
            <p className="small text-secondary">
              You may not modify, publish, transmit, participate in the transfer or sale, create derivative works, or in any way exploit any of the content, in whole or in part.
            </p>
          </SectionData>

          <SectionData id="user-generations">
            <h3 className="mb-3">User-Generated Content</h3>
            <p className="mb-3">
              The website does not currently accept user-generated content submissions. Any materials or feedback submitted through the website become the property of AvinyaCareFoundation.
            </p>
          </SectionData>

          <SectionData id="limitation-of-liability">
            <h3 className="mb-3">Limitation of Liability</h3>
            <p className="mb-3">
              AvinyaCareFoundation, its directors, employees, and affiliates shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages, including without limitation loss of data, lost profits, or other losses, resulting from the use or inability to use the website.
            </p>
          </SectionData>

          <SectionData id="applicable-law">
            <h3 className="mb-3">Applicable Law</h3>
            <p className="small text-secondary">
              These terms and conditions are governed by and construed in accordance with the laws of India, without regard to its conflict of law principles.
            </p>
          </SectionData>

          <SectionData id="contact">
            <h3 className="mb-3">Contact Us</h3>
            <p className="mb-0">
              If you have questions or comments about these Terms & Conditions, please contact us at:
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

export default TermsPage;