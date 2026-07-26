import { socialLinks } from "../content/portfolio";

type SocialLinksProps = {
  showEmailAddress?: boolean;
  className?: string;
};

export function SocialLinks({ showEmailAddress = false, className = "" }: SocialLinksProps) {
  return (
    <ul className={`social-links ${className}`.trim()}>
      {socialLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
          >
            {showEmailAddress && link.label === "Email"
              ? link.href.replace("mailto:", "")
              : link.label}
            {link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
