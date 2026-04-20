export default function Footer() {
  return (
    <div
      style={{
        background: "#0f172a",
        color: "#cbd5e1",
        padding: "50px 80px 20px",
        marginTop: "60px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* TOP SECTION */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "40px",
          marginBottom: "40px",
        }}
      >
        {/* BRAND */}
        <div style={{ maxWidth: "300px" }}>
          <h2 style={{ color: "white", marginBottom: "10px" }}>
            Retina<span style={{ color: "#38bdf8" }}>AI</span>
          </h2>

          <p style={{ fontSize: "14px", lineHeight: "1.6" }}>
            AI-powered retinal screening platform for early detection of
            diabetic retinopathy. Empowering healthcare with intelligent
            diagnostics.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h4 style={{ color: "white", marginBottom: "10px" }}>Quick Links</h4>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "14px" }}>
            <li style={{ marginBottom: "8px" }}>Home</li>
            <li style={{ marginBottom: "8px" }}>Dashboard</li>
            <li style={{ marginBottom: "8px" }}>Sign In</li>
          </ul>
        </div>

        {/* FEATURES */}
        <div>
          <h4 style={{ color: "white", marginBottom: "10px" }}>Features</h4>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "14px" }}>
            <li style={{ marginBottom: "8px" }}>AI Detection</li>
            <li style={{ marginBottom: "8px" }}>Real-time Analytics</li>
            <li style={{ marginBottom: "8px" }}>Secure Data</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 style={{ color: "white", marginBottom: "10px" }}>Contact</h4>
          <p style={{ fontSize: "14px", marginBottom: "6px" }}>
            📧 support@retinaai.com
          </p>
          <p style={{ fontSize: "14px" }}>📞 +91 98765 43210</p>
        </div>
      </div>

      {/* DIVIDER */}
      <div
        style={{
          height: "1px",
          background: "#334155",
          marginBottom: "20px",
        }}
      />

      {/* BOTTOM */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "13px",
          flexWrap: "wrap",
        }}
      >
        <p>© 2026 RetinaAI. All rights reserved.</p>

        <div style={{ display: "flex", gap: "15px" }}>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Security</span>
          <span>BY NIKSHAY</span>
        </div>
      </div>
    </div>
  );
}