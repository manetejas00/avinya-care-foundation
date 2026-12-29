import React, { useEffect, useState } from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';
import { FadeInUp } from '../utils/animations';
import { getDiagnosticTests } from '../services/diagnosticApi';

const DoctorsPage = () => {
  const [diagnosticTests, setDiagnosticTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDiagnosticTests().then(setDiagnosticTests).finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading diagnostic tests...</div>;

  return (
    <main>
      <section className="py-6">
        <Container>
          <SectionTag>Available Tests</SectionTag>
          <SectionTitle>Our Diagnostic Test Catalog</SectionTitle>
          <SectionSubtitle>
            Comprehensive test panels and packages for preventive health screening.
          </SectionSubtitle>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <Row className="gy-4">
            {diagnosticTests.map((test, index) => (
              <Col md={6} lg={4} sm={12} key={index} className="reveal-animate fade-in-up">
                <div className="card">
                  <div className="card-img-wrapper">
                    <img 
                      src={test.image || '/assets/images/placeholder-test.jpg'} 
                      alt={test.name} 
                      loading="lazy"
                    />
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">{test.name}</h3>
                    <p className="card-text">
                      {test.description || 'Clinician-directed laboratory panel subject to confirmation'}
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="small text-secondary">
                        {test.price || 'Consultation required'}
                      </span>
                      <a 
                        href="/#donation-guide" 
                        className="btn btn-primary btn-small"
                        data-test-id={test.id}
                      >
                        Book Now
                      </a>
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
          <SectionTag>6-Stage Diagnostic Booking Process</SectionTag>
          <SectionTitle>Book a Diagnostic Test</SectionTitle>
          <SectionSubtitle>
            Step-by-step guide to getting your diagnostic tests done.
          </SectionSubtitle>
          <div className="story-progress-indicator">
            <div className="story-progress-fill" style={{ width: '60%' }} />
          </div>
          <div className="row gy-3 mt-4">
            <div className="col-sm-6 reveal-animate fade-in-up" style={{ transitionDelay: '0s' }}>
              <div className="card p-3 text-center">
                <div className="fs-2 text-primary">1</div>
                <h6 className="mt-2">Consultation</h6>
                <p className="small text-secondary">Discuss your health concerns</p>
              </div>
            </div>
            <div className="col-sm-6 reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card p-3 text-center">
                <div className="fs-2 text-primary">2</div>
                <h6 className="mt-2">Test Selection</h6>
                <p className="small text-secondary">Choose your panel</p>
              </div>
            </div>
            <div className="col-sm-6 reveal-animate fade-in-up" style={{ transitionDelay: '0.2s' }}>
              <div className="card p-3 text-center">
                <div className="fs-2 text-primary">3</div>
                <h6 className="mt-2">Sample Collection</h6>
                <p className="small text-secondary">Home or clinic visit</p>
              </div>
            </div>
            <div className="col-sm-6 reveal-animate fade-in-up" style={{ transitionDelay: '0.3s' }}>
              <div className="card p-3 text-center">
                <div className="fs-2 text-primary">4</div>
                <h6 className="mt-2">Laboratory Analysis</h6>
                <p className="small text-secondary">Clinician-directed panels</p>
              </div>
            </div>
            <div className="col-sm-6 reveal-animate fade-in-up" style={{ transitionDelay: '0.4s' }}>
              <div className="card p-3 text-center">
                <div className="fs-2 text-primary">5</div>
                <h6 className="mt-2">Results Delivery</h6>
                <p className="small text-secondary">Digital reports</p>
              </div>
            </div>
            <div className="col-sm-6 reveal-animate fade-in-up" style={{ transitionDelay: '0.5s' }}>
              <div className="card p-3 text-center">
                <div className="fs-2 text-primary">6</div>
                <h6 className="mt-2">Follow-up Care</h6>
                <p className="small text-secondary">Doctor consultation</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default DoctorsPage;