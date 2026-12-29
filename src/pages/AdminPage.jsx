import React, { useEffect, useState } from 'react';
import { Container, Section, SectionTag, SectionTitle, SectionSubtitle } from '../utils/styles';
import { FadeInUp } from '../utils/animations';
import { getFormSubmissions, getGalleries, getSiteSettings } from '../services/healthcareDb';

const AdminPage = () => {
  const [submissions, setSubmissions] = useState([]);
  const [galleries, setGalleries] = useState([]);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getFormSubmissions().then(setSubmissions),
      getGalleries().then(setGalleries),
      getSiteSettings().then(setSettings)
    ]).finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading admin data...</div>;

  return (
    <main className="min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
        <div className="container">
          <a className="navbar-brand" href="/">
            <img src="/assets/logo-emblem.png" width="30" height="30" alt="AvinyaCareFoundation" />
            AvinyaCareFoundation
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarnav">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarnav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link" href="/">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="/diagnostic-tests">Diagnostics</a></li>
              <li className="nav-item"><a className="nav-link" href="/crowdfunding">Campaigns</a></li>
              <li className="nav-item"><a className="nav-link" href="/admin">Admin</a></li>
            </ul>
          </div>
        </div>
      </nav>

      <Section>
        <Container>
          <SectionTitle>Admin Dashboard</SectionTitle>
          <SectionSubtitle>Foundation management portal</SectionSubtitle>
        </Container>
      </Section>

      <section className="py-6">
        <Container>
          <Row className="gy-4">
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up">
              <div className="card text-white bg-primary mb-3" style={{ height: '180px' }}>
                <div className="card-body">
                  <h5 className="card-title">Total Submissions</h5>
                  <h2 className="card-text">{submissions.length}</h2>
                  <p className="card-text small">Total form submissions received</p>
                </div>
              </div>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card text-white bg-secondary mb-3" style={{ height: '180px' }}>
                <div className="card-body">
                  <h5 className="card-title">Active Campaigns</h5>
                  <h2 className="card-text">{galleries.length}</h2>
                  <p className="card-text small">Active crowdfunding campaigns</p>
                </div>
              </div>
            </Col>
            <Col md={4} lg={4} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.2s' }}>
              <div className="card text-white bg-success mb-3" style={{ height: '180px' }}>
                <div className="card-body">
                  <h5 className="card-title">Beneficiaries</h5>
                  <h2 className="card-text">1,500+</h2>
                  <p className="card-text small">People served this year</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-6">
        <Container>
          <SectionTag>Recent Submissions</SectionTag>
          <SectionTitle>Latest Form Submissions</SectionTitle>
          <SectionSubtitle>
            Most recent applications and requests
          </SectionSubtitle>
          <div className="table-responsive">
            <table className="table table-hover small">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Form Type</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {submissions.slice(0, 10).map((sub, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{sub.name || 'Anonymous'}</td>
                    <td>{(sub.form_type || '').replace(/_/g, ' ').trim() || 'Contact'}</td>
                    <td>{sub.created_at ? sub.created_at.split(' ')[0] : 'N/A'}</td>
                    <td>
                      <span className="badge bg-secondary text-caption">
                        {sub.status || 'PENDING'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="py-6 bg-light">
        <Container>
          <SectionTag>Statistics</SectionTag>
          <SectionTitle>Key Metrics</SectionTitle>
          <SectionSubtitle>
            Foundation overview data
          </SectionSubtitle>
          <Row className="gy-4">
            <Col md={6} lg={3} sm={12} className="reveal-animate fade-in-up">
              <div className="card text-center p-3">
                <div className="fs-3 text-primary mb-2">₹</div>
                <div className="h1 fw-bold">{settings.total_donations || 0}</div>
                <p className="small text-secondary">Total Donations</p>
              </div>
            </Col>
            <Col md={6} lg={3} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.1s' }}>
              <div className="card text-center p-3">
                <div className="fs-3 text-primary mb-2">₹</div>
                <div className="h1 fw-bold">{settings.total_beneficiaries || 0}</div>
                <p className="small text-secondary">Total Beneficiaries</p>
              </div>
            </Col>
            <Col md={6} lg={3} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.2s' }}>
              <div className="card text-center p-3">
                <div className="fs-3 text-primary mb-2">🏥</div>
                <div className="h1 fw-bold">{campaigns.length}</div>
                <p className="small text-active">Active Campaigns</p>
              </div>
            </Col>
            <Col md={6} lg={3} sm={12} className="reveal-animate fade-in-up" style={{ transitionDelay: '0.3s' }}>
              <div className="card text-center p-3">
                <div className="fs-3 text-primary mb-2">📊</div>
                <div className="h1 fw-bold">{settings.health_camps_conducted || 0}</div>
                <p className="small text-secondary">Health Camps</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};

export default AdminPage;