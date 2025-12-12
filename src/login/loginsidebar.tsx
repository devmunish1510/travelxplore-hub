'use client';
import '../styles/login.css'


export default function LoginSidebar() {
  const features = [
    {
      icon: (
        <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: "Secure Login",
      description: "Enterprise-grade security with end-to-end encryption"
    },
    {
      icon: (
        <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Fast Performance",
      description: "Lightning-fast loading and response times"
    },
    {
      icon: (
        <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 
            20H2v-2a3 3 0 015.356-1.857M7 
            20v-2c0-.656.126-1.283.356-1.857m0 
            0a5.002 5.002 0 019.288 0M15 
            7a3 3 0 11-6 0 3 3 0 016 0zm6 
            3a2 2 0 11-4 0 2 2 0 014 
            0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Collaborative",
      description: "Connect with creators and team members"
    }
  ];

  return (
    <div className="sidebar-container">
      <div className="sidebar-inner">

        {/* HEADER */}
        <div className="sidebar-header">
          <div className="sidebar-logo-row">
            <div className="sidebar-logo-box">
              <svg className="sidebar-logo-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 
                  9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="sidebar-title">TRAVEL Explorer Hub</h1>
          </div>

          <p className="sidebar-subtitle">
            Join thousands of creators and professionals
          </p>
        </div>

        {/* FEATURES */}
        <div className="sidebar-features">
          <h2 className="sidebar-features-title">Why join our platform?</h2>

          <div className="features-list">
            {features.map((feature, index) => (
              <div key={index} className="feature-item">
                <div className="feature-icon-box">
                  {feature.icon}
                </div>

                <div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <div className="sidebar-footer">
          <div className="footer-left">
            <p className="footer-trusted-text">Trusted by industry leaders</p>

            <div className="footer-badges">
              {["Havris America", "Danger Bits", "Machia Chakkar"].map((name, i) => (
                <span key={i} className="footer-badge">{name}</span>
              ))}
            </div>
          </div>

          <div className="footer-right">
            <p className="footer-growth-value">25-75</p>
            <p className="footer-growth-label">Monthly Growth</p>
          </div>
        </div>

      </div>
    </div>
  );
}
