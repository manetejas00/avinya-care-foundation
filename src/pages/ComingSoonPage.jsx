import React from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';

const ComingSoonPage = () => {
  return (
    <main>
      <section className="py-6 bg-primary text-white">
        <Container>
          <SectionTag>Coming Soon</SectionTag>
          <SectionTitle>New Features Coming Soon</SectionTitle>
          <SectionSubtitle>
            Exciting new initiatives and features are in development for AvinyaCareFoundation.
          </SectionSubtitle>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <Row className="gy-4">
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up">
              <div className="card text-white p-4">
                <h5 className="card-title mb-3">Mobile App</h5>
                <p className="card-text">
                  A dedicated mobile app for AvinyaCareFoundation to access services, book appointments, and receive updates on the go.
                </p>
              </div>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card text-white p-4">
                <h5 className="card-title mb-3">Online Store</h5>
                <p className="card-text">
                  Official AvinyaCareFoundation merchandise and awareness items available for purchase.
                </p>
              </div>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.2s' }}>
              <div className="card text-white p-4">
                <h5 className="card-title mb-3">Teleconsultation</h5>
                <p className="card-text">
                  Virtual doctor consultations for initial assessment and health guidance from the comfort of your home.
                </p>
              </div>
            </Col>
          </Row>
          <Row className="gy-4 mt-6">
            <Col md={12} className="reveal-animate fade-in-up">
              <div className="card text-white p-4">
                <h5 className="card-title mb-3">Wellness Programs</h5>
                <p className="card-text">
                  New wellness and preventive health programs currently in development, focused on chronic disease prevention and mental health awareness.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};

export default ComingSoonPage;