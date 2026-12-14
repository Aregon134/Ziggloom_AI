import agency from "@/content/Agency.json";
import navigation from "@/content/Navigation.json";

export function Footer() {
  return (
    <footer className="zg-footer j5buJW_variable uBJf4W_variable">
      <div className="zg-foot-top">
        <div>
          <p>Have a project in mind?</p>
          <a className="zg-link" href={`mailto:${agency.email}`}>
            {agency.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <a href="/">Home</a>
          {navigation.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href="/how-we-work/">How we work</a>
          <a href="/#contact">Contact</a>
        </nav>
      </div>
      <div className="zg-signature" aria-hidden="true">
        {agency.name.toLowerCase()}
        <span>{agency.tagline}</span>
      </div>
      <div className="zg-legal" data-footer-bar>
        <p>
          © {new Date().getFullYear()} {agency.name}
          {agency.brandMark}
        </p>
        <a href="/legal/privacy/">Privacy policy</a>
        <a href="/legal/terms/">Terms of service</a>
      </div>
    </footer>
  );
}
