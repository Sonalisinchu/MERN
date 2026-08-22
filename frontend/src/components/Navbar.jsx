import { Link, useLocation } from "react-router-dom"

const Navbar = () => {
  const location = useLocation()

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/service", label: "Service" },
    { to: "/contact", label: "Contact" },
    { to: "/state", label: "State" },
    { to: "/effect", label: "Effect" },
    { to: "/form", label: "Form" },
    { to: "/user", label: "User" },
  ]

  return (
    <nav style={{
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "0 32px",
      boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
      position: "sticky",
      top: 0,
      zIndex: 1000,
    }}>
      <ul style={{
        display: "flex",
        listStyle: "none",
        margin: 0,
        padding: 0,
        gap: "4px",
        alignItems: "center",
        flexWrap: "wrap",
      }}>
        {navLinks.map(({ to, label }) => {
          const isActive = location.pathname === to
          return (
            <li key={to}>
              <Link to={to} style={{
                display: "block",
                padding: "18px 16px",
                color: isActive ? "#fff" : "rgba(255,255,255,0.75)",
                textDecoration: "none",
                fontFamily: "'Segoe UI', sans-serif",
                fontWeight: isActive ? "700" : "500",
                fontSize: "14px",
                letterSpacing: "0.5px",
                borderBottom: isActive ? "3px solid #fff" : "3px solid transparent",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  e.target.style.color = "#fff"
                  e.target.style.borderBottom = "3px solid rgba(255,255,255,0.5)"
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.target.style.color = "rgba(255,255,255,0.75)"
                  e.target.style.borderBottom = "3px solid transparent"
                }
              }}>
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default Navbar