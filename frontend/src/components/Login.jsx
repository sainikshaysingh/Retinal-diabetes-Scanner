export default function Login() {
  return (
    <div style={{
      background: "#eaf4fb",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>

      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "12px",
        width: "300px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
      }}>

        <h2 style={{ marginBottom: "20px", textAlign: "center" }}>
          Sign In
        </h2>

        <input
          type="email"
          placeholder="Email"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            border: "1px solid #ccc"
          }}
        />

        <input
          type="password"
          placeholder="Password"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "6px",
            border: "1px solid #ccc"
          }}
        />

        <button style={{
          width: "100%",
          padding: "10px",
          background: "#2a9df4",
          color: "white",
          border: "none",
          borderRadius: "6px"
        }}>
          Login
        </button>

      </div>
    </div>
  );
}