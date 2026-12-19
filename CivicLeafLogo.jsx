import React from 'react';

export function CivicLeafLogo({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M23 5C14.5 5 7 9.8 5.2 18.2C4.8 20.1 5.4 21.8 6.8 22.8C9.8 23.4 13.8 22.4 17.2 19.3C21.1 15.7 23 10.6 23 5Z"
        fill="currentColor"
        fillOpacity="0.96"
      />
      <path
        d="M7 22.5C10.5 17.8 14.5 13.5 19.8 9.2"
        stroke="#1B4332"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M12.5 16.5C12.2 14.1 13.1 12.1 14.6 10.7"
        stroke="#1B4332"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
