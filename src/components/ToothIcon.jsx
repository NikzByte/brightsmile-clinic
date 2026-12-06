export function ToothIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2.5c-2.1 0-3.1 1.1-4.4 1.1-1.9 0-3.6 1.6-3.6 4.3 0 2.3.6 4.1 1.1 6.1.5 1.9.9 4.2 2 6 .6 1 1.3 1.5 2 1.5 1.2 0 1.3-2.3 1.6-3.7.2-1 .5-1.8 1.3-1.8s1.1.8 1.3 1.8c.3 1.4.4 3.7 1.6 3.7.7 0 1.4-.5 2-1.5 1.1-1.8 1.5-4.1 2-6 .5-2 1.1-3.8 1.1-6.1 0-2.7-1.7-4.3-3.6-4.3-1.3 0-2.3-1.1-4.4-1.1Z"
        fill={color}
      />
    </svg>
  );
}

export function BracesIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4.5 9.5c0-2 1.4-3.5 3.2-3.5h8.6c1.8 0 3.2 1.5 3.2 3.5v4c0 2.2-1.5 4.5-3.4 4.5-.9 0-1.4-.7-1.8-1.6-.4-.9-.9-1.4-2.3-1.4s-1.9.5-2.3 1.4c-.4.9-.9 1.6-1.8 1.6-1.9 0-3.4-2.3-3.4-4.5v-4Z"
        stroke={color}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M3 11.5h18" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="6.5" y="9.75" width="3" height="3.5" rx="0.8" fill={color} />
      <rect x="10.5" y="9.75" width="3" height="3.5" rx="0.8" fill={color} />
      <rect x="14.5" y="9.75" width="3" height="3.5" rx="0.8" fill={color} />
    </svg>
  );
}

export function CleaningIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M11 4.5c-1.7 0-2.6.9-3.6.9-1.5 0-2.9 1.3-2.9 3.5 0 1.9.5 3.4.9 5 .4 1.5.7 3.4 1.6 4.8.5.8 1 1.2 1.6 1.2 1 0 1.1-1.9 1.3-3 .2-.8.4-1.4 1.1-1.4s.9.6 1.1 1.4c.2 1.1.3 3 1.3 3 .6 0 1.1-.4 1.6-1.2.9-1.4 1.2-3.3 1.6-4.8.4-1.6.9-3.1.9-5 0-2.2-1.4-3.5-2.9-3.5-1 0-1.9-.9-3.6-.9Z"
        stroke={color}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M19 3.5v3M17.5 5h3M20 9.5v2M19 10.5h2"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WhiteningIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 4.5c-1.8 0-2.7.9-3.8.9-1.6 0-3 1.3-3 3.6 0 1.9.5 3.4.9 5.1.4 1.6.8 3.5 1.7 5 .5.8 1.1 1.3 1.7 1.3 1 0 1.1-1.9 1.3-3.1.2-.8.4-1.5 1.2-1.5s1 .7 1.2 1.5c.2 1.2.3 3.1 1.3 3.1.6 0 1.2-.5 1.7-1.3.9-1.5 1.3-3.4 1.7-5 .4-1.7.9-3.2.9-5.1 0-2.3-1.4-3.6-3-3.6-1.1 0-2-.9-3.8-.9Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12 7.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z"
        fill={color}
      />
      <path
        d="M4.5 4.5l1 1M19.5 4.5l-1 1M12 2v1.2"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CheckupIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 3.5c-1.9 0-2.9 1-4 1-1.7 0-3.2 1.4-3.2 3.8 0 2 .5 3.6 1 5.4.4 1.7.8 3.7 1.8 5.3.5.9 1.1 1.3 1.8 1.3 1 0 1.2-2 1.4-3.3.2-.9.4-1.6 1.2-1.6s1 .7 1.2 1.6c.2 1.3.4 3.3 1.4 3.3.7 0 1.3-.4 1.8-1.3 1-1.6 1.4-3.6 1.8-5.3.5-1.8 1-3.4 1-5.4 0-2.4-1.5-3.8-3.2-3.8-1.1 0-2.1-1-4-1Z"
        stroke={color}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 10.5l1.7 1.7 3.5-3.5"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ToothWatermark({ className = '', style = {} }) {
  return (
    <svg
      className={`tooth-mark ${className}`}
      style={{ top: '-40px', right: '-30px', width: '220px', height: '220px', ...style }}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2.5c-2.1 0-3.1 1.1-4.4 1.1-1.9 0-3.6 1.6-3.6 4.3 0 2.3.6 4.1 1.1 6.1.5 1.9.9 4.2 2 6 .6 1 1.3 1.5 2 1.5 1.2 0 1.3-2.3 1.6-3.7.2-1 .5-1.8 1.3-1.8s1.1.8 1.3 1.8c.3 1.4.4 3.7 1.6 3.7.7 0 1.4-.5 2-1.5 1.1-1.8 1.5-4.1 2-6 .5-2 1.1-3.8 1.1-6.1 0-2.7-1.7-4.3-3.6-4.3-1.3 0-2.3-1.1-4.4-1.1Z"
        fill="#1C2B3A"
      />
    </svg>
  );
}
