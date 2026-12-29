import React from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';

const AboutPage = () => {
  return (
    <main>
      <section className="py-6 bg-light">
        <Container>
          <SectionTag>About Us</SectionTag>
          <SectionTitle>Who We Are</SectionTitle>
          <SectionSubtitle>
            AvinyaCareFoundation is a humanitarian organization dedicated to health awareness, early screening drives, compassionate patient support, and caregiver navigation across Mumbai-Virar. No one should face a health crisis alone.
          </SectionSubtitle>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <Row className="gy-4">
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up">
              <div className="card p-4">
                <h4 className="card-title mb-3">Our Mission</h4>
                <p className="card-text">
                  To provide accessible healthcare services, health awareness education, and compassionate support to underserved communities across Mumbai-Virar, ensuring no one faces a health crisis alone.
                </p>
              </div>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card p-4">
                <h4 className="card-title mb-3">Our Vision</h4>
                <p className="card-text">
                  A society where quality healthcare is a right, not a privilege, and every individual has access to compassionate care and preventive health resources.
                </p>
              </div>
            </Col>
          </Row>
          <Row className="gy-4 mt-6">
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up">
              <div className="card p-4">
                <h4 className="card-title mb-3">Our Values</h4>
                <ul className="list-unstyled">
                  <li className="mb-2"><strong>Compassion:</strong> We care with empathy and kindness</li>
                  <li className="mb-2"><strong>Integrity:</strong> We act with honesty and transparency</li>
                  <li className="mb-2"><strong>Excellence:</strong> We strive for the highest standards in all we do</li>
                  <li><strong>Respect:</strong> We honor the dignity of every individual</li>
                </ul>
              </div>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card p-4">
                <h4 className="card-title mb-3">Our Reach</h4>
                <p className="card-text">
                  Operating across Mumbai-Virar, we have established partnerships with local clinics, diagnostic centers, and community organizations to extend our impact.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <SectionTag>Our Team</SectionTag>
          <SectionTitle>Meet the Team</SectionTitle>
          <SectionSubtitle>
            Dedicated professionals committed to serving the community with heart and expertise.
          </SectionSubtitle>
          <Row className="gy-4">
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up">
              <div className="card text-center p-3">
                <div className="fs-3 text-primary mb-2">🏥</div>
                <h5>Dr. Healthcare Director</h5>
                <p className="small text-secondary">Medical Leadership</p>
              </div>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card text-center p-3">
                <div className="fs-3 text-primary mb-2">💼</div>
                <h5>Program Coordinator</h5>
                <p className="small text-secondary">Operations & Logistics</p>
              </div>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.2s' }}>
              <div className="card text-center p-3">
                <div className="fs-3 text-primary mb-2">🤝</div>
                <h5>Community Outreach</h5>
                <p className="small text-secondary">Patient Support</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};

export default AboutPage;