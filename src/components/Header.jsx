import { useState } from 'react'
import { Sparkles, Menu, X } from 'lucide-react'

function Header({ navItems, activeNav, setActiveNav }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleNavClick = (id) => {
    setActiveNav(id)
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="header glass-panel">
      <div className="header-container">
        {/* Left: Logo */}
        <div className="logo" onClick={() => handleNavClick(navItems[0].id)}>
          <div className="logo-icon">
            <Sparkles size={22} />
          </div>
          <span className="logo-text">Test<span className="text-gradient">Site</span></span>
        </div>

        {/* Right: Navigation Items */}
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-btn ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Hamburger Toggle Button */}
        <button
          className="mobile-toggle-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <nav className="mobile-nav animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`mobile-nav-btn ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Header
