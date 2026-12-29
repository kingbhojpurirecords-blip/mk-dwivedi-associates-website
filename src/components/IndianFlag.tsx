interface IndianFlagProps {
  className?: string;
}

/**
 * Authentic National Flag of India (3:2 aspect ratio)
 * Exact tricolour bands: India Saffron (#FF9933), White (#FFFFFF), India Green (#138808)
 * Centered Navy Blue (#000080) Ashoka Chakra with 24 evenly spaced spokes.
 */
export function IndianFlag({ className = 'w-14 h-auto' }: IndianFlagProps) {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  const beads = Array.from({ length: 24 }, (_, i) => i * 15 + 7.5);

  return (
    <svg
      viewBox="0 0 900 600"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="National Flag of India"
      className={className}
    >
      {/* Top Saffron Band */}
      <rect x="0" y="0" width="900" height="200" fill="#FF9933" />
      {/* Middle White Band */}
      <rect x="0" y="200" width="900" height="200" fill="#FFFFFF" />
      {/* Bottom Green Band */}
      <rect x="0" y="400" width="900" height="200" fill="#138808" />

      {/* Navy Blue Ashoka Chakra (centered in white band, diameter = 3/4 of band height = 150px, radius = 75px) */}
      <g transform="translate(450, 300)" fill="#000080" stroke="#000080">
        {/* Outer Ring */}
        <circle cx="0" cy="0" r="75" fill="none" strokeWidth="10" />
        {/* Central Hub */}
        <circle cx="0" cy="0" r="14" stroke="none" />

        {/* 24 Evenly Spaced Spokes */}
        {spokes.map((angle) => (
          <polygon
            key={`spoke-${angle}`}
            points="0,-12 3.2,-42 0,-70 -3.2,-42"
            stroke="none"
            transform={`rotate(${angle})`}
          />
        ))}

        {/* 24 Inner Rim Semicircular Beads between Spokes */}
        {beads.map((angle) => (
          <circle
            key={`bead-${angle}`}
            cx="0"
            cy="-70"
            r="3.4"
            stroke="none"
            transform={`rotate(${angle})`}
          />
        ))}
      </g>
    </svg>
  );
}
