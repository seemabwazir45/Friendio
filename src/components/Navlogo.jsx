import React from "react";

const NavLogo = () => {
  return (
    <svg
      width="90%"
      height="30%"
      viewBox="0 0 220 60"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        <linearGradient id="friendioGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5EE7DF" />
          <stop offset="100%" stopColor="#B490FF" />
        </linearGradient>
      </defs>

      <circle cx="30" cy="30" r="20" fill="url(#friendioGradient)" />
      <circle cx="24" cy="26" r="3" fill="white" />
      <circle cx="36" cy="26" r="3" fill="white" />
      <circle cx="30" cy="36" r="3" fill="white" />
      <line x1="24" y1="26" x2="36" y2="26" stroke="white" strokeWidth="1.5" />
      <line x1="24" y1="26" x2="30" y2="36" stroke="white" strokeWidth="1.5" />
      <line x1="36" y1="26" x2="30" y2="36" stroke="white" strokeWidth="1.5" />

      <text
        x="60"
        y="38"
        fontFamily="Poppins, Arial, sans-serif"
        fontSize="26"
        fontWeight="600"
        fill="#ffffff"
      >
        Friend<tspan fill="url(#friendioGradient)">io</tspan>
      </text>
    </svg>
  );
};

export default NavLogo;