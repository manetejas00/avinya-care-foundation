import React, { useEffect, useState } from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';
import { FadeInUp } from '../utils/animations';
import { HeroSection, HeroContent, HeroTag, HeroHeadline, HeroDescription, HeroCTAGroup, HeroCTABtnPrimary, HeroCTABtnSecondary } from '../components/hero';
import { StatCard } from '../components/stat-card';
import { ServiceCard } from '../components/service-card';
import { getSiteSettings } from '../services/healthcareDb';
import { getDiagnosticTests } from '../services/diagnosticApi';
import { getCampaigns } from '../services/crowdfundingApi';

const HomePage = () => {
  const [settings, setSettings] = useState({});
  const [diagnosticTests, setDiagnosticTests] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getSiteSettings().then(setSettings),
      getDiagnosticTests().then(setDiagnosticTests),
      getCampaigns().then(setCampaigns)
    ]).finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading home page...</div>;

  return (
    <main>
      <HeroSection>
        <HeroContent>
          <HeroTag>AvinyaCareFoundation</HeroTag>
          <HeroHeadline>
            No One Should Face a Health Crisis Alone<br/><span>Compassionate care for everyone</span>
          </HeroHeadline>
          <HeroDescription>
            We provide healthcare awareness, early screening drives, compassionate patient support, and caregiver navigation across Mumbai-Virar.
          </HeroDescription>
          <HeroCTAGroup>
            <HeroCTABtnPrimary>Explore Our Services</HeroCTABtnPrimary>
            <HeroCTABtnSecondary>View Programs</HeroCTABtnSecondary>
          </HeroCTAGroup>
        </HeroContent>
      </HeroSection>

      <Section>
        <Container>
          <SectionTag>Our Mission</SectionTag>
          <SectionTitle>Healing with <span>Compassion</span></SectionTitle>
          <SectionSubtitle>
            AvinyaCareFoundation is a humanitarian organization dedicated to health awareness, 
            early screening drives, compassionate patient support, and caregiver navigation 
            across Mumbai-Virar. No one should face a health crisis alone.
          </SectionSubtitle>
        </Container>
      </Section>

      <Section className="py-6">
        <Container>
          <Row className="gy-4">
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up" data-index="0">
              <StatCard>
                <div className="stat-number" data-target="1500">0</div>
                <div>People Served</div>
              </StatCard>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up-2" data-index="1">
              <StatCard>
                <div className="stat-number" data-target="85">0</div>
                <div>Partner Clinics</div>
              </StatCard>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up-3" data-index="2">
              <StatCard>
                <div className="stat-number" data-target="24">0</div>
                <div>Health Camps</div>
              </StatCard>
            </Col>
          </Row>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionTag>Our Services</SectionTag>
          <SectionTitle>What We Do</SectionTitle>
          <SectionSubtitle>
            Comprehensive healthcare services designed to support the community.
          </SectionSubtitle>
          <Row className="gy-4 mt-6">
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up">
              <ServiceCard>
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 2c1.66 0 3.05.67 4.24 1.76l-3.07 3.87C13.16 7.31 11.73 6 10 6 5.86 6 2 11.86 2 12s3.86 6 8.94 6zM8.5 13.5l1.5 2.5 1.8-1.38L12 18l.88-1.05L13.5 13.5 8.5 13.5z"/>
                  </svg>
                </div>
                <h4 className="card-title">Diagnostic Testing</h4>
                <p className="card-text">Subsidized lab tests, full-body checkups, and clinician-directed panels with sample collection subject to confirmation.</p>
              </ServiceCard>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up-2">
              <ServiceCard>
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 2c1.66 0 3.05.67 4.24 1.76l-3.07 3.87C13.16 7.31 11.73 6 10 6 5.86 6 2 11.86 2 12s3.86 6 8.94 6zM8.5 13.5l1.5 2.5 1.8-1.38L12 18l.88-1.05L13.5 13.5 8.5 13.5z"/>
                  </svg>
                </div>
                <h4 className="card-title">Patient Support</h4>
                <p className="card-text">Compassionate navigation, counseling, and guidance through health crises for patients and families.</p>
              </ServiceCard>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up-3">
              <ServiceCard>
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 2c1.66 0 3.05.67 4.24 1.76l-3.07 3.87C13.16 7.31 11.73 6 10 6 5.86 6 2 11.86 2 12s3.86 6 8.94 6zM8.5 13.5l1.5 2.5 1.8-1.38L12 18l.88-1.05L13.5 13.5 8.5 13.5z"/>
                  </svg>
                </div>
                <h4 className="card-title">Health Awareness</h4>
                <p className="card-text">Community education programs, cancer screening drives, and wellness workshops across Mumbai-Virar.</p>
              </ServiceCard>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up-4">
              <ServiceCard>
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 2c1.66 0 3.05.67 4.24 1.76l-3.07 3.87C13.16 7.31 11.73 6 10 6 5.86 6 2 11.86 2 12s3.86 6 8.94 6zM8.5 13.5l1.5 2.5 1.8-1.38L12 18l.88-1.05L13.5 13.5 8.5 13.5z"/>
                  </svg>
                </div>
                <h4 className="card-title">Caregiver Support</h4>
                <p className="card-text">Resources and guidance for caregivers supporting loved ones through health challenges.</p>
              </ServiceCard>
            </Col>
          </Row>
        </Container>
      </Section>

      <Section>
        <Container>
          <Row className="gy-4 mt-6">
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up">
              <blockquote className="blockquote">
                <p className="mb-0">
                  "AvinyaCareFoundation transformed how my family accessed healthcare during a difficult time. 
                  The support and guidance made all the difference."
                </p>
                <footer className="blockquote-footer">
                  <cite title="Name">Community Member</cite>
                </footer>
              </blockquote>
            </Col>
            <Col md={6} lg={6} sm={12} className="reveal-animate fade-in-up-2">
              <blockquote className="blockquote">
                <p className="mb-0">
                  "The diagnostic testing program provided us with affordable lab work and 
                  the care navigation was invaluable."
                </p>
                <footer className="blockquote-footer">
                  <cite title="Name">Patient Family</cite>
                </footer>
              </blockquote>
            </Col>
          </Row>
        </Container>
      </Section>
    </main>
  );
};

export default HomePage;