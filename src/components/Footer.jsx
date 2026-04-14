import "./Footer.css";

export default function Footer({ info }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <div className="footer__logo">
            <span className="footer__logo-mark">
              {info.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)}
            </span>
            <span className="footer__logo-name">{info.name}</span>
          </div>
          <p className="footer__tagline">
            {info.role} · Based in {info.location}
          </p>
        </div>
        <p className="footer__copy">
          © {year} {info.name}. Crafted with care.
        </p>
      </div>
    </footer>
  );
}
