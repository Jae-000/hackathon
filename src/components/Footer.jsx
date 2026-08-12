import { Sparkles, Globe, Mail, Shield } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer glass-panel">
      <div className="footer-container">
        {/* Left: Site Info */}
        <div className="footer-info">
          <div className="footer-brand">
            <Sparkles size={20} className="text-gradient" />
            <span className="footer-title">TestSite</span>
          </div>
          <p className="footer-desc">
            깔끔하고 반응형인 테스트 웹사이트입니다. Header, Body, Footer 구조로 제작되었습니다.
          </p>
        </div>

        {/* Right: Quick Links / Contact Info */}
        <div className="footer-meta">
          <div className="meta-item">
            <Globe size={16} /> <span>www.testsite-demo.com</span>
          </div>
          <div className="meta-item">
            <Mail size={16} /> <span>support@testsite.com</span>
          </div>
          <div className="meta-item">
            <Shield size={16} /> <span>개인정보 처리방침 | 이용약관</span>
          </div>
        </div>
      </div>

      <div className="footer-copyright">
        <p>© 2026 TestSite All rights reserved. Built with React & Vanilla CSS.</p>
      </div>
    </footer>
  )
}

export default Footer
