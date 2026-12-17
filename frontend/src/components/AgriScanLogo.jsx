import React from "react";

export function AgriScanLogo({
  className = "w-6 h-6",
  bracketColor = "#8CC650",
  leafColor = "#8CC650",
  veinColor = "#124324",
  showVein = true,
  strokeWidth = 2.2,
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Viewfinder corner brackets */}
      <path
        d="M3.5 11.5V6.5C3.5 4.84315 4.84315 3.5 6.5 3.5H11.5"
        stroke={bracketColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.5 3.5H29.5C31.1569 3.5 32.5 4.84315 32.5 6.5V11.5"
        stroke={bracketColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32.5 24.5V29.5C32.5 31.1569 31.1569 32.5 29.5 32.5H24.5"
        stroke={bracketColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 32.5H6.5C4.84315 32.5 3.5 31.1569 3.5 29.5V24.5"
        stroke={bracketColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tilted leaf inside scanner frame */}
      <path
        d="M12.2 11.8C17.4 10.6 22.8 13.4 24.1 18.8C24.7 21.4 23.6 23.7 21.4 24.4C18.8 25.2 15.3 23.9 13.3 21.1C11.2 18.2 11.1 14.3 12.2 11.8Z"
        fill={leafColor}
      />
      {showVein && (
        <path
          d="M14.6 14.6L21.5 21.8"
          stroke={veinColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
