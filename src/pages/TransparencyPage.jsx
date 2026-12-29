import React from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';

const TransparencyPage = () => {
  return (
    <main>
      <section className="py-6 bg-light">
        <Container>
          <SectionTag>Transparency</SectionTag>
          <SectionTitle>Financial Transparency</SectionTitle>
          <SectionSubtitle>
            Our commitment to accountability and responsible use of donations.
          </SectionSubtitle>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <SectionData id="financial-statement">
            <h3 className="mb-3">Financial Overview</h3>
            <p className="mb-3">
              AvinyaCareFoundation is committed to full financial transparency. We believe that our donors and stakeholders have the right to know how their contributions are used to further our mission.
            </p>
          </SectionData>

          <SectionData id="allocation-breakdown">
            <h3 className="mb-3">Fund Allocation</h3>
            <p className="mb-3">
              Donations are allocated across the following key areas:
            </p>
            <ul className="list-unstyled small text-secondary">
              <li><strong>Healthcare Services (55%):</sup> Subsidized diagnostic tests, treatment support, and clinical care</li>
              <li><strong>Health Camps (25%):</sup> Community screening events, wellness workshops, and preventive care</li>
              <li><strong>Patient Support (15%):</sup> Counseling, navigation assistance, and resource coordination</li>
              <li><strong>Administration (5%):</sup> Operational costs, staff, and system maintenance</li>
            </ul>
          </SectionData>

          <SectionData id="annual-reports">
            <h3 className="mb-3">Annual Reports</h3>
            <p className="mb-3">
              Detailed annual transparency reports are available for download, providing comprehensive financial summaries, beneficiary counts, and program impact metrics for each fiscal year.
            </p>
            <div className="mt-3">
              <a href="#" className="text-primary small underline">
                2023-2024 Annual Transparency Report
              </a>
              <span className="ms-2">• PDF • 2.4 MB</span>
            </div>
          </SectionData>

          <SectionData id="beneficiary-stories">
            <h3 className="mb-3">Beneficiary Impact</h3>
            <p className="mb-3">
              We share anonymized stories and data about the individuals and families supported by your contributions, demonstrating the real-world impact of donations.
            </p>
            <ul className="list-unstyled small text-secondary">
              <li>📊 1,500+ beneficiaries served in the last fiscal year</li>
              <li>🩸 800+ diagnostic tests conducted and subsidized</li>
              <li>🏥 50+ health camps conducted across Mumbai-Virar</li>
              <li>💊 300+ families received patient support assistance</li>
            </ul>
          </SectionData>

          <SectionData id="governance">
            <h3 className="mb-3">Governance & Oversight</h3>
            <p className="mb-3">
              AvinyaCareFoundation is overseen by a dedicated board of directors and advisory committee who ensure financial responsibility, program effectiveness, and compliance with all regulatory requirements, including 80G tax exemption compliance.
            </p>
          </SectionData>

          <SectionData id="audit-commitment">
            <h3 className="mb-3">Annual Audits</h3>
            <p className="mb-3">
              Independent third-party audits are conducted annually to verify financial statements, donation processing, and program expenditure. Audit reports are available upon request from our finance department.
            </p>
          </SectionData>

          <SectionData id="contact">
            <h3 className="mb-3">Contact Us</h3>
            <p className="mb-0">
              For inquiries regarding financial transparency or to request additional information, please contact us at:
            </p>
            <p className="mt-2 small text-secondary">
              📧 finance@avinyacarefoundation.org<br />
              📞 +91-7447441116<br />
              📍 210, Global Plaza, Global City, Virar West
            </p>
          </SectionData>
        </Container>
      </section>
    </main>
  );
};

export default TransparencyPage;