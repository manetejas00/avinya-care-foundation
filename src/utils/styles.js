import React from 'react';

export const Container = ({ children, fluid = false }) => {
  const className = fluid ? 'container-fluid' : 'container';
  return <div className={className}>{children}</div>;
};

export const Section = ({ children }) => {
  return <section className="section">{children}</section>;
};

export const SectionTag = ({ children }) => {
  return (
    <span className="section-tag">
      {children}
    </span>
  );
};

export const SectionTitle = ({ children, className: extraClass }) => {
  return (
    <h2 className="section-title {extraClass || ''}">
      {children}
    </h2>
  );
};

export const SectionSubtitle = ({ children }) => {
  return (
    <p className="section-subtitle">
      {children}
    </p>
  );
};