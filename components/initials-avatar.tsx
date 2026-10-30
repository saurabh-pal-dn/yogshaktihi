import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

// Deterministic hue from the name so each person keeps the same color.
function hue(name: string) {
  let h = 0;
  for (const char of name) h = (h * 31 + char.charCodeAt(0)) % 360;
  return h;
}

export function InitialsAvatar({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex select-none items-center justify-center rounded-full font-medium text-white",
        className,
      )}
      style={{ backgroundColor: `hsl(${hue(name)} 45% 40%)` }}
    >
      {initials(name)}
    </div>
  );
}
