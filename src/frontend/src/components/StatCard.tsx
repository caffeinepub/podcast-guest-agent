import { useCountUp } from "../hooks/useScrollAnimation";

interface StatCardProps {
  value: number;
  suffix?: string;
  label: string;
  format?: (n: number) => string;
}

export default function StatCard({
  value,
  suffix = "",
  label,
  format,
}: StatCardProps) {
  const defaultFormat = (n: number) => `${n.toLocaleString()}${suffix}`;
  const ref = useCountUp(value, format ?? defaultFormat);

  return (
    <div className="flex flex-col items-center text-center py-6 px-4">
      <span
        ref={ref}
        className="stat-number text-4xl lg:text-5xl"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        0
      </span>
      <span
        className="text-charcoal font-body text-sm mt-2 font-medium uppercase tracking-wide"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {label}
      </span>
    </div>
  );
}
