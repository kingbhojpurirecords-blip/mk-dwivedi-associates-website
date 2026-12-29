interface AdvocateEmblemProps {
  className?: string;
}

export function AdvocateEmblem({ className = 'w-9 h-9' }: AdvocateEmblemProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 3L41 9.5V23.2C41 33.8 33.7 41.9 24 45C14.3 41.9 7 33.8 7 23.2V9.5L24 3Z"
        fill="#E5F4E9"
        stroke="#163451"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M24 6.5L37.5 11.7V23C37.5 31.6 31.6 38.3 24 41C16.4 38.3 10.5 31.6 10.5 23V11.7L24 6.5Z"
        fill="#FFFFFF"
        stroke="#D7E8FA"
        strokeWidth="1.2"
      />
      {/* Central Pillar of Scales */}
      <path d="M24 12.5V33.5" stroke="#163451" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 34H30" stroke="#27864D" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="24" cy="12.5" r="2" fill="#27864D" />
      {/* Balance Beam */}
      <path d="M14 17.5H34" stroke="#163451" strokeWidth="1.8" strokeLinecap="round" />
      {/* Left Scale */}
      <path d="M15.5 17.5L12.5 24.5H18.5L15.5 17.5Z" stroke="#163451" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M12 24.5C12 26.7 13.6 28 15.5 28C17.4 28 19 26.7 19 24.5H12Z" fill="#27864D" />
      {/* Right Scale */}
      <path d="M32.5 17.5L29.5 24.5H35.5L32.5 17.5Z" stroke="#163451" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M29 24.5C29 26.7 30.6 28 32.5 28C34.4 28 36 26.7 36 24.5H29Z" fill="#27864D" />
    </svg>
  );
}
