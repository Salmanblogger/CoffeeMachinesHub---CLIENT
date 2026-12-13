import React from 'react';

interface LogoProps {
  className?: string;
  fill?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "h-12", fill = "currentColor" }) => {
  // Salman's round "Coffee Hub Machines" logo (public/images/logo.png, circular with transparent corners).
  // The fill prop is kept for existing callers but no longer used.
  void fill;
  return (
    <img
      src="/images/logo.png"
      alt="Coffee Machines Hub"
      width={256}
      height={256}
      className={className + ' w-auto object-contain'}
    />
  );
};

export default Logo;