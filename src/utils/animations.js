import React from 'react';

export const FadeInUp = ({ children, index = 0, delay = 0 }) => {
  const style = {
    opacity: 1,
    transform: 'translateY(0)',
    transition: `opacity 0.5s ease, transform 0.5s ease`,
    transitionDelay: `${delay}s`
  };
  return <span style={style}>{children}</span>;
};

export const StaggerChildren = ({ children, baseDelay = 0 }) => {
  const ReactChildren = React.Children.toArray(children);
  return ReactChildren.map((child, index) => {
    const childDelay = baseDelay + index * 0.1;
    return React.cloneElement(child, {
      ...child.props,
      style: {
        ...child.props.style,
        transitionDelay: `${childDelay}s`
      }
    });
  });
};