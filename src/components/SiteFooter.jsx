import { BrandIcon } from './BrandIcon.jsx';
import { ExternalLink } from './ExternalLink.jsx';

export function SiteFooter({ profile }) {
  return (
    <footer aria-label="Site footer and contact" className="site-footer">
      <div className="site-footer-sections">
        <div className="site-footer-section">
          <div className="site-footer-title">Links</div>
          <div aria-label="Footer links" className="site-footer-grid">
            {profile.links.map((link) => (
              <FooterLink entry={link} key={link.id} />
            ))}
          </div>
        </div>

        <div className="site-footer-section">
          <div className="site-footer-title">Contact</div>
          <div aria-label="Footer contact" className="site-footer-grid">
            {profile.contact.map((entry) => (
              <FooterLink entry={entry} key={entry.id} text={entry.text} />
            ))}
          </div>
        </div>
      </div>

      <div className="site-footer-meta">
        <span className="site-footer-signature">{profile.brand.title}</span>
        <ExternalLink className="site-footer-repo" href={profile.repo.href}>
          {profile.repo.label}
          <span aria-hidden="true" className="site-footer-repo-mark">
            ↗
          </span>
        </ExternalLink>
      </div>
    </footer>
  );
}

function FooterLink({ entry, text = entry.label }) {
  return (
    <ExternalLink className="site-footer-link" href={entry.href}>
      <span aria-hidden="true" className="site-footer-icon">
        <BrandIcon name={entry.icon ?? entry.id} />
      </span>
      <span>{text}</span>
    </ExternalLink>
  );
}
