import { profile } from "@/data/content";

/** Simple line/brand marks drawn on a 24x24 grid. */
const ICONS = {
  linkedin: (
    <path
      fill="currentColor"
      d="M5 8.5h3V19H5zM6.5 4a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10.5 8.5h2.9v1.5c.5-.9 1.6-1.8 3.3-1.8 3 0 3.8 1.9 3.8 4.6V19h-3v-5.3c0-1.4-.3-2.6-1.8-2.6s-2.2 1.1-2.2 2.6V19h-3z"
    />
  ),
  x: (
    <path
      fill="currentColor"
      d="M4 4h4.6l3.9 5.4L17 4h2.6l-5.9 6.9L20.5 20h-4.6l-4.2-5.8L6.6 20H4l6.4-7.4z"
    />
  ),
  github: (
    <path
      fill="currentColor"
      d="M12 2.5a9.6 9.6 0 0 0-3 18.7c.5.1.7-.2.7-.5v-1.7c-2.7.6-3.2-1.2-3.2-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.4-1.1-4.4-4.8 0-1.1.4-1.9 1-2.6-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.5 1 2.6 0 3.7-2.3 4.6-4.4 4.8.3.3.6.9.6 1.8v2.6c0 .3.2.6.7.5A9.6 9.6 0 0 0 12 2.5z"
    />
  ),
  email: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <rect x="3.5" y="6" width="17" height="12" rx="1" />
      <path d="M4 6.5l8 6 8-6" />
    </g>
  ),
} as const;

const LABELS: Record<keyof typeof ICONS, string> = {
  linkedin: "LinkedIn",
  x: "X (Twitter)",
  github: "GitHub",
  email: "Email",
};

interface SocialIconsProps {
  className?: string;
  iconClassName?: string;
}

/** Social links from content.ts, in the reference order: LinkedIn, X, GitHub, email. */
export default function SocialIcons({ className, iconClassName = "size-5" }: SocialIconsProps) {
  const order = ["linkedin", "x", "github", "email"] as const;
  return (
    <ul className={`flex items-center ${className ?? ""}`}>
      {order.map((key) => (
        <li key={key}>
          <a
            href={profile.links[key]}
            target={key === "email" ? undefined : "_blank"}
            rel={key === "email" ? undefined : "noopener noreferrer"}
            aria-label={LABELS[key]}
            className="grid place-items-center p-2 opacity-70 transition hover:text-lamp-amber hover:opacity-100"
          >
            <svg viewBox="0 0 24 24" className={iconClassName} aria-hidden="true">
              {ICONS[key]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
