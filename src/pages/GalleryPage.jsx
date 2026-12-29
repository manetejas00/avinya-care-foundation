import React from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';

const GalleryPage = () => {
  return (
    <main>
      <section className="py-6">
        <Container>
          <SectionTag>Gallery</SectionTag>
          <SectionTitle>Our Impact</SectionTitle>
          <SectionSubtitle>
            Visual stories from our community health initiatives and events.
          </SectionSubtitle>
        </Container>
      </section>

      <section className="py-6 bg-light">
        <Container>
          <SectionTag>Patient Stories</SectionTag>
          <SectionTitle>Patient Testimonials</SectionTitle>
          <SectionSubtitle>
            Real stories from individuals whose lives have been touched by AvinyaCareFoundation.
          </SectionSubtitle>
          <Row className="gy-4">
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up">
              <div className="card h-100">
                <div className="card-img-wrapper" style={{ height: '200px', background: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span>Patient 1</span>
                </div>
                <div className="card-body">
                  <h5 className="card-title">Free Screening Experience</h5>
                  <p className="card-text small text-secondary">
                    "The cancer screening camp was life-changing. The team was professional and caring."</p>
                </div>
              </div>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card h-100">
                <div className="card-img-wrapper" style={{ height: '200px', background: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span>Patient 2</span>
                </div>
                <div className="card-body">
                  <h5 className="card-title">Diagnostic Support</h5>
                  <p className="card-text small text-secondary">
                    "Subsidized tests helped my family during a difficult time."</p>
                </div>
              </div>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.2s' }}>
              <div className="card h-100">
                <div className="card-img-wrapper" style={{ height: '200px', background: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span>Patient 3</span>
                </div>
                <div className="card-body">
                  <h5 className="card-title">Camp Experience</h5>
                  <p className="card-text small text-secondary">
                    "Grateful for the support and guidance during my mother's treatment."</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <SectionTag>Events & Camps</SectionTag>
          <SectionTitle>Health Camps & Events</SectionTitle>
          <SectionSubtitle>
            Documenting our community health initiatives.
          </SectionSubtitle>
          <Row className="gy-4">
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up">
              <div className="card h-100">
                <div className="card-img-wrapper" style={{ height: '200px', background: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span>Camp 1</span>
                </div>
                <div className="card-body">
                  <h5 className="card-title">Cancer Awareness Camp</h5>
                  <p className="card-text small text-secondary">June 2024 | 200+ beneficiaries</p>
                </div>
              </div>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card h-100">
                <div className="card-img-wrapper" style={{ height: '200px', background: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span>Camp 2</span>
                </div>
                <div className="card-body">
                  <h5 className="card-title">Cardiac Checkup Camp</h5>
                  <p className="card-text small text-secondary">July 2024 | 150+ beneficiaries</p>
                </div>
              </div>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.2s' }}>
              <div className="card h-100">
                <div className="card-img-wrapper" style={{ height: '200px', background: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span>Camp 3</span>
                </div>
                <div className="card-body">
                  <h5 className="card-title">Diabetes Screening</h5>
                  <p className="card-text small text-secondary">August 2024 | 180+ beneficiaries</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};

export default GalleryPage;