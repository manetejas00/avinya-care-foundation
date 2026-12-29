import React from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';

const GetInvolvedPage = () => {
  return (
    <main>
      <section className="py-6 bg-light">
        <Container>
          <SectionTag>Get Involved</SectionTag>
          <SectionTitle>Join Us in Making a Difference</SectionTitle>
          <SectionSubtitle>
            There are many ways to support AvinyaCareFoundation's mission.
          </SectionSubtitle>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <Row className="gy-4">
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up">
              <div className="card p-4">
                <h4 className="card-title mb-3">Volunteer</h4>
                <p className="card-text">
                  Dedicate your time and skills to support our community health initiatives. Volunteer roles include health camp assistance, awareness outreach, and administrative support.
                </p>
                <ul className="list-unstyled small text-secondary">
                  <li>Medical professionals (doctors, nurses, technicians)</li>
                  <li>Community outreach and education</li>
                  <li>Event coordination and logistics</li>
                  <li>Administrative and fundraising support</li>
                </ul>
                <button className="btn btn-primary mt-3">Become a Volunteer</button>
              </div>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card p-4">
                <h4 className="card-title mb-3">Donate</h4>
                <p className="card-text">
                  Support our initiatives with a financial contribution. Your donation funds diagnostic tests, health camps, patient support, and awareness programs.
                </p>
                <p className="mt-3 small">
                  ₹500 can fund one comprehensive diagnostic test package
                </p>
                <button className="btn btn-secondary mt-3">Donate Now</button>
              </div>
            </Col>
          </Row>
          <Row className="gy-4 mt-6">
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up">
              <div className="card p-4">
                <h4 className="card-title mb-3">Partner With Us</h4>
                <p className="card-text">
                  Establish a partnership with AvinyaCareFoundation to extend our reach and impact. We welcome collaborations with corporations, NGOs, and community organizations.
                </p>
                <ul className="list-unstyled small text-secondary">
                  <li>Corporate social responsibility partnerships</li>
                  <li>Co-hosted health camps and screening drives</li>
                  <li>Employee volunteer programs</li>
                  <li>Cause-related marketing initiatives</li>
                </ul>
                <button className="btn btn-primary mt-3">Discuss Partnership</button>
              </div>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card p-4">
                <h4 className="card-title mb-3">Spread Awareness</h4>
                <p className="card-text">
                  Help us reach more people by sharing our mission and resources within your community and networks.
                </p>
                <ul className="list-unstyled small text-secondary">
                  <li>Share on social media</li>
                  <li>Distribute informational materials</li>
                  <li>Talk to your community about preventive health</li>
                  <li>Voluntary word-of-mouth outreach</li>
                </ul>
                <button className="btn btn-secondary mt-3">Share Story</button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <SectionTag>Volunteer Stories</SectionTag>
          <SectionTitle>Volunteer Experiences</SectionTitle>
          <SectionSubtitle>
            What it's like to volunteer with us.
          </SectionSubtitle>
          <Row className="gy-4">
            <Col md={12} className="reveal-animate fade-in-up">
              <div className="card p-4">
                <h5 className="card-title mb-2">"Making a Difference"</h5>
                <p className="small text-secondary text-muted">
                  "Volunteering at the cancer screening camp was incredibly rewarding. Seeing the relief on people's faces when they received their results reminded me why I dedicate my time to this cause."</p>
              </div>
            </Col>
          </Row>
          <Row className="gy-4 mt-4">
            <Col md={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card p-4">
                <h5 className="card-title mb-2">"Community Impact"</h5>
                <p className="small text-secondary text-muted">
                  "The gratitude from families who couldn't afford diagnostic tests was humbling. Knowing AvinyaCareFoundation was there to help made all the difference."</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};

export default GetInvolvedPage;