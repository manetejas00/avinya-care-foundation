import React from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';

const EventsPage = () => {
  return (
    <main>
      <section className="py-6 bg-light">
        <Container>
          <SectionTag>Health Events</SectionTag>
          <SectionTitle>Upcoming Health Events</SectionTitle>
          <SectionSubtitle>
            Community health camps, screening drives, and wellness workshops.
          </SectionSubtitle>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <Row className="gy-4">
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up">
              <div className="card p-4">
                <h4 className="card-title mb-3">Free Cancer Screening Camp</h4>
                <p className="card-text small text-secondary">
                  Date: January 15, 2024 | Time: 10 AM - 4 PM | Location: Global Plaza, Virar West
                </p>
                <button className="btn btn-primary mt-3">Register Now</button>
              </div>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card card-border p-4">
                <h4 className="card-title mb-3">Cardiac Wellness Workshop</h4>
                <p className="card-text small text-secondary">
                  Date: January 22, 2024 | Time: 9 AM - 12 PM | Location: AvinyaCare Foundation Office
                </p>
                <button className="btn btn-secondary mt-3">Learn More</button>
              </div>
            </Col>
          </Row>
          <Row className="gy-4 mt-6">
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up">
              <div className="card p-4">
                <h4 className="card-title mb-3">Diabetes Awareness Day</h4>
                <p className="card-text small text-secondary">
                  Date: February 5, 2024 | Time: 10 AM - 3 PM | Location: Community Center, Vasai
                </p>
                <button className="btn btn-primary mt-3">Register Now</button>
              </div>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card card-border p-4">
                <h4 className="card-title mb-3">Mother & Child Health Camp</h4>
                <p className="card-text small text-secondary">
                  Date: February 12, 2024 | Time: 9 AM - 2 PM | Location: Global City, Virar West
                </p>
                <button className="btn btn-secondary mt-3">Learn More</button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <SectionTag>Past Events</SectionTag>
          <SectionTitle>Recent Health Camps</SectionTitle>
          <SectionSubtitle>
            Summary of recently conducted health events and community programs.
          </SectionSubtitle>
          <Row className="gy-4 mt-6">
            <Col md={12} className="reveal-animate fade-in-up">
              <div className="card p-4">
                <h5 className="card-title mb-2">Last Month's Impact</h5>
                <ul className="list-unstyled small text-secondary">
                  <li>📊 150+ beneficiaries served</li>
                  <li>🩸 50+ diagnostic tests conducted</li>
                  <li>💊 30+ medication consultations</li>
                  <li>📋 15+ referral cases arranged</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};

export default EventsPage;