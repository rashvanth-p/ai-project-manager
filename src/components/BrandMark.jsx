function BrandMark({ size = 36 }) {
  return (
    <span className="brand-mark" style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 36 36"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="brandGradient" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#4F46E5" />
            <stop offset="1" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="10" fill="url(#brandGradient)" />
        <path
          d="M11 13L25 11M11 13L13 25M13 25L25 24M25 11L25 24"
          stroke="#fff"
          strokeWidth="1.3"
          strokeOpacity="0.85"
          strokeLinecap="round"
        />
        <circle cx="11" cy="13" r="2.4" fill="#fff" />
        <circle cx="25" cy="11" r="2.4" fill="#fff" />
        <circle cx="13" cy="25" r="2.4" fill="#fff" />
        <circle cx="25" cy="24" r="2.4" fill="#fff" />
      </svg>
    </span>
  );
}

export default BrandMark;