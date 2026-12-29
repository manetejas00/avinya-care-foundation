import React, { useEffect, useState } from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';
import { FadeInUp } from '../utils/animations';
import { getCampaigns } from '../services/crowdfundingApi';
import { getSiteSettings } from '../services/healthcareDb';

const CrowdfundingPage = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getCampaigns().then(setCampaigns),
      getSiteSettings().then(setSettings)
    ]).finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading campaigns...</div>;

  return (
    <main>
      <section className="py-6">
        <Container>
          <SectionTag>Tax Exemptions</SectionTag>
          <SectionTitle>80G Tax Benefits</SectionTitle>
          <SectionSubtitle>
            Donations to AvinyaCareFoundation are eligible for tax exemption under Section 80G of the Income Tax Act.
          </SectionSubtitle>
          <div className="row gy-4 mt-4">
            <div className="col-md-6">
              <div className="card p-4">
                <h5 className="card-title">80G Certificate</h5>
                <p className="card-text">
                  All donations receive an 80G receipt via email within 48 hours of contribution.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card p-4">
                <h5 className="card-title">Tax Exemption Up to 50%</h5>
                <p className="card-text">
                  Depending on the donation amount and donor category, exemptions apply as per government guidelines.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <SectionTag>Active Campaigns</SectionTag>
          <SectionTitle>Current Emergency Relief Campaigns</SectionTitle>
          <SectionSubtitle>
            Support critical healthcare needs in our community.
          </SectionSubtitle>
          <Row className="gy-4">
            {campaigns.map((campaign, index) => (
              <Col md={6} lg={4} sm={12} key={index} className="reveal-animate fade-in-up">
                <div className="card h-100">
                  <div className="card-img-wrapper">
                    <img 
                      src={campaign.image || '/assets/images/placeholder-campaign.jpg'} 
                      alt={campaign.title} 
                      loading="lazy"
                    />
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h4 className="card-title">{campaign.title}</h4>
                    <p className="card-text small text-secondary">
                      {campaign.target_amount ? `₹${campaign.target_amount} target` : 'Fundraising goal'}
                    </p>
                    <div className="mt-auto">
                      <div className="progress" style={{ height: '8px' }}>
                        <div className="progress-bar" role="progressbar" 
                             style={{ width: campaign.progress_percent || '0%' }} 
                             aria-valuenow={campaign.progress_percent || 0}
                             aria-valuemin="0"
                             aria-valuemax="100">
                          ${campaign.progress_percent || '0'}%
                        </div>
                      </div>
                      <p className="small text-end mt-2">
                        ₹{campaign.current_amount || '0'} of ₹{campaign.target_amount || '0'}
                      </p>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-6 bg-light">
        <Container>
          <SectionTag>How It Works</SectionTag>
          <SectionTitle>The Donation Process</SectionTitle>
          <SectionSubtitle>
            Step-by-step guide to contributing.
          </SectionSubtitle>
          <ol className="custom-ol">
            <li>
              <span className="custom-ol-criteria">Choose a campaign</span> - Browse active campaigns and select one that resonates with you.
            </li>
            <li>
              <span className="custom-ol-criteria">Select amount</span> - Choose your donation amount (₹100 minimum).
            </li>
            <li>
              <span className="custom-ol-criteria">Secure payment</span> - Use UPI, card, or net banking through our secure portal.
            </li>
            <li>
              <span className="custom-ol-criteria">Receive 80G receipt</span> - Get your tax exemption certificate via email.
            </li>
            <li>
              <span className="custom-ol-criteria">Impact update</span> - Receive updates on how your contribution helped.
            </li>
          </ol>
        </Container>
      </section>
    </main>
  );
};

export default CrowdfundingPage;