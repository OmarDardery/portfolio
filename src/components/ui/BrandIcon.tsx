// Line icons from the brand kit: 24px grid, 1.75 stroke, currentColor.
const paths = {
  projects: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M3 8.5h18" />
      <path d="m10 12-2.3 2.2 2.3 2.2M14 12l2.3 2.2-2.3 2.2" />
    </>
  ),
  infrastructure: (
    <>
      <rect x="4" y="3.5" width="16" height="7" rx="1.5" />
      <rect x="4" y="13.5" width="16" height="7" rx="1.5" />
      <path d="M7.5 7h.01M7.5 17h.01M11 7h5.5M11 17h5.5" />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m3.6 7.2 8.4 6 8.4-6" />
    </>
  ),
};

export type BrandIconName = keyof typeof paths;

export function BrandIcon({
  name,
  size = 24,
  className,
}: {
  name: BrandIconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={`brand-icon ${className ?? ""}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
