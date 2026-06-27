export default function Badge({
  children,
}) {
  return (
    <span
      className="
      inline-flex
      items-center
      px-4
      py-2
      rounded-full
      bg-yellow-500/10
      border
      border-yellow-500/30
      text-yellow-400
      text-sm
      font-medium
      "
    >
      {children}
    </span>
  );
}