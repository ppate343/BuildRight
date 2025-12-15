import Navbar from "../components/common/Navbar";
import "../styles/landing.css";

export default function LandingPage() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <h1>Build AI Products Right — From the Start</h1>
        <p>
          AI-powered documentation, architecture diagrams, and validation flows
          that ensure every product starts with clarity and alignment.
        </p>
        <div className="hero-buttons">
          <a href="#cta" className="btn primary">Create Account & Try It</a>
          <a href="#solution" className="btn secondary">See How It Works</a>
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="problem">
        <h2>Most teams rush to build. Few build right.</h2>
        <p>
          Startups often jump straight into coding without clear architecture,
          documentation, or technical validation. BuildRight enforces structure
          before a single line of code is written — saving time, money, and
          sanity.
        </p>
      </section>

      {/* Features */}
      <section id="features">
        <h2 className="center">Your Pre-Development Command Center</h2>
        <div className="features">
          <div className="feature">
            <h3>AI-Generated Docs</h3>
            <p>
              Automatically create technical specs, feature breakdowns, and
              design briefs from plain ideas.
            </p>
          </div>
          <div className="feature">
            <h3>Architecture Diagrams</h3>
            <p>
              Visualize systems, data flow, and APIs through instant diagram
              generation.
            </p>
          </div>
          <div className="feature">
            <h3>Validation Checklists</h3>
            <p>
              Ensure readiness across privacy, scalability, and compliance
              before development begins.
            </p>
          </div>
          <div className="feature">
            <h3>Stakeholder Alignment</h3>
            <p>
              Assign roles, gather approvals, and create shared understanding
              before kickoff.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="cta">
        <h2>Ready to BuildRight?</h2>
        <p>
          Join early adopters shaping the future of pre-development workflows.
        </p>
        <a href="#" className="btn primary">
          Create Account
        </a>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 BuildRight. All rights reserved.</p>
        <p>
          <a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Contact</a>
        </p>
      </footer>
    </>
  );
}
