const rotation = { right: 0, "up-right": -45, down: 90, left: 180 };

export function Arrow({
  direction = "right",
  size = 20,
}: {
  direction?: keyof typeof rotation;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M4 12h16m-7-7 7 7-7 7"
        transform={`rotate(${rotation[direction]} 12 12)`}
      />
    </svg>
  );
}
