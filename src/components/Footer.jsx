import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container footer-grid">
        <div>
          <Link
            className="footer-brand"
            to="/"
            style={{
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "var(--white)",
              marginBottom: "15px",
            }}
          >
            <span
              style={{
                fontSize: "24px",
                fontWeight: "600",
                letterSpacing: "2px",
              }}
            >
              ELEVATED INDIA
            </span>

            <small
              style={{
                color: "var(--accent-gold)",
                marginTop: "4px",
              }}
            >
              Private Travel House
            </small>
          </Link>

          <p
            style={{
              color: "rgba(255, 255, 255, 0.66)",
              lineHeight: "1.8",
            }}
          >
            Elevated India is a private travel house crafting bespoke journeys
            across India with rare access, cultural depth, and quiet luxury.
          </p>
        </div>

        <div>
          <h3>Journeys</h3>

          <Link to="/journeys">Journeys</Link>
          <br />

          <Link to="/sanctuary">Experiences</Link>
          <br />

          <Link to="/destinations">Destinations</Link>
          <br />

          <Link to="/journal">Journal</Link>
        </div>

        <div>
          <h3>Explore</h3>

          <Link to="/contact">Concierge</Link>
          <br />

          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Contact</h3>

          <Link to="/contact">Begin Your Journey</Link>
          <br />

          <a href="mailto:hello@elevatedindia.com">hello@elevatedindia.com</a>

          <br />

          <a href="tel:+919999999999">+91 99999 99999</a>

          <p>Private inquiries only</p>
        </div>
      </div>

      <div
        className="container footer-bottom"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "50px",
          borderTop: "1px solid rgba(255,255,255,.1)",
          paddingTop: "20px",
        }}
      >
        <span style={{ color: "rgba(255, 255, 255, 0.5)" }}>Copyright 2026 Elevated India</span>

        <span style={{ color: "rgba(255, 255, 255, 0.5)" }}>
          Privacy Policy / Terms of Service{" "}
        </span>

        {/* SIDE CREDIT */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 8px",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: "8px",
            width: "fit-content",
          }}
        >
          <a
            href="https://play.fabulousmedia.in"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="FabulousMedia"
            style={{
              background: "#ffffff",
              borderRadius: "4px",
              padding: "2px",
              opacity: 0.6,
              transition: ".3s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = ".6")}
          >
            <img
              src="https://play.fabulousmedia.in/sitecredit/images/fabulousmedia.svg"
              alt="FabulousMedia"
              style={{
                height: "12px",
                width: "auto",
              }}
            />
          </a>

          <div
            style={{
              width: "1px",
              height: "12px",
              background: "rgba(255,255,255,.2)",
            }}
          />

          <a
            href="https://gocommercially.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GoCommercially"
            style={{
              background: "#fff",
              borderRadius: "4px",
              padding: "2px",
              opacity: 0.6,
              transition: ".3s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = ".6")}
          >
            <img
              src="https://play.fabulousmedia.in/sitecredit/images/gocommercially.svg"
              alt="GoCommercially"
              style={{
                height: "12px",
                width: "auto",
              }}
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
