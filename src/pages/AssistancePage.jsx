import React from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';

const AssistancePage = () => {
  return (
    <main>
      <section className="py-6 bg-light">
        <Container>
          <SectionTag>Patient Support</SectionTag>
          <SectionTitle>Compassionate Patient Support</SectionTitle>
          <SectionSubtitle>
            We provide guidance and resources through health crises for patients and families.
          </SectionSubtitle>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <Row className="gy-4">
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up">
              <div className="card p-4">
                <h4 className="card-title mb-3">Caregiver Guidance</h4>
                <p className="card-text">
                  Resources and guidance for caregivers supporting loved ones through health challenges, including navigation of healthcare systems and emotional support resources.
                </p>
              </div>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card p-4">
                <h4 className="card-title mb-3">Financial Navigation</h4>
                <p className="card-text">
                  Information about subsidized diagnostic tests, payment plans, and resources to help manage healthcare costs during treatment.
                </p>
              </div>
            </Col>
          </Row>
          <Row className="gy-4 mt-6">
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up">
              <div className="card p-4">
                <h4 className="card-title mb-3">Emotional Support</h4>
                <p className="card-text">
                  Counseling referrals and support groups for patients and families coping with health challenges and chronic conditions.
                </p>
              </div>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card p-4">
                <h4 className="card-title mb-3">Transport Assistance</h4>
                <p className="card-text">
                  Guidance on transport options for medical appointments and treatment sessions, including coordination with local service providers.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <SectionTag>Screening Drives</SectionTag>
          <SectionTitle>Health Awareness Camps</SectionTitle>
          <SectionSubtitle>
            Regular community screening drives and wellness workshops across Mumbai-Virar.
          </SectionSubtitle>
          <Row className="gy-4 mt-6">
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up">
              <div className="card text-center p-4">
                <div className="fs-3 text-primary mb-3">🔍</div>
                <h5>Free Cancer Screening</h5>
                <p className="small text-secondary">Monthly screening drives</p>
              </div>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card text-center p-4">
                <div className="fs-3 text-primary mb-3">💓</div>
                <h5>Cardiac Checkups</h5>
                <p className="small text-secondary">Quarterly wellness camps</p>
              </div>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.2s' }}>
              <div className="card text-center p-4">
                <div className="fs-3 text-primary mb-3">🏥</div>
                <h5>Full Body Checkups</h5>
                <p className="small text-secondary">Bi-annual health camps</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};

export default AssistancePage;