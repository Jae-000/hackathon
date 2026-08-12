import { useState } from 'react'
import { Rocket, ShieldCheck, Zap, Heart, CheckCircle2, Send, BarChart2, Layers } from 'lucide-react'

function Body({ activeNav, navItems }) {
  const [formSubmitted, setFormSubmitted] = useState(false)

  const activeItem = navItems.find((item) => item.id === activeNav) || navItems[0]

  const handleFormSubmit = (e) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => setFormSubmitted(false), 3000)
  }

  return (
    <main className="main-content">
      {/* Active Nav Banner Indicator */}
      <div className="active-banner glass-panel">
        <span className="badge">현재 선택된 메뉴</span>
        <h2>{activeItem.label} 섹션</h2>
        <p>네비게이션 클릭에 따라 본문 테스트 콘텐츠가 변경됩니다.</p>
      </div>

      {/* Dynamic Content Sections */}
      {activeNav === 'nav1' && (
        <section className="content-section animate-fade-in">
          <div className="hero-box glass-card">
            <Rocket className="hero-icon text-gradient" size={48} />
            <h1>심플하고 반응형인 <span className="text-gradient">테스트 웹사이트</span></h1>
            <p>
              이 사이트는 React 및 바닐라 CSS로 제작되었으며, 
              다양한 디바이스 환경에서 깔끔하고 유연하게 반응하도록 설계되었습니다.
            </p>
          </div>

          <div className="card-grid">
            <div className="glass-card info-card">
              <Zap className="card-icon" size={28} />
              <h3>빠른 응답 속도</h3>
              <p>Vite 번들러 기반으로 최적화되어 빠른 초동 로딩을 보장합니다.</p>
            </div>
            <div className="glass-card info-card">
              <ShieldCheck className="card-icon" size={28} />
              <h3>안정적인 구조</h3>
              <p>컴포넌트 단위로 분리된 유연한 모듈 구조입니다.</p>
            </div>
            <div className="glass-card info-card">
              <Heart className="card-icon" size={28} />
              <h3>깔끔한 디자인</h3>
              <p>직관적이고 가독성이 뛰어난 미니멀 바닐라 CSS 레이아웃입니다.</p>
            </div>
          </div>
        </section>
      )}

      {activeNav === 'nav2' && (
        <section className="content-section animate-fade-in">
          <div className="section-title-box">
            <h2>네비게이션 2 - 주요 기능 테스트</h2>
            <p>다양한 카드 형태의 테마 요소를 확인하실 수 있습니다.</p>
          </div>

          <div className="feature-list-grid">
            {[
              { title: '반응형 그리드 레이아웃', desc: '모바일, 태블릿, 데스크톱 크기에 자동으로 맞춤 조율됩니다.' },
              { title: 'CSS Custom Properties', desc: '색상, 여백, 폰트를 중앙 변수로 제어합니다.' },
              { title: 'Glassmorphism 효과', desc: '은은한 블러와 반투명 효과로 세련된 분위기를 연출합니다.' },
              { title: '인터랙티브 탭 시스템', desc: '상단 네비게이션 클릭 시 동적으로 콘텐츠가 스위칭됩니다.' },
            ].map((feature, idx) => (
              <div key={idx} className="glass-card feature-item">
                <CheckCircle2 className="check-icon" size={24} />
                <div>
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeNav === 'nav3' && (
        <section className="content-section animate-fade-in">
          <div className="section-title-box">
            <h2>네비게이션 3 - 데이터 & 통계 테스트</h2>
            <p>테스트용 수치 및 통계 데이터 보드의 예시입니다.</p>
          </div>

          <div className="stats-grid">
            <div className="glass-card stat-card">
              <BarChart2 size={32} className="stat-icon" />
              <div className="stat-value text-gradient">99.9%</div>
              <div className="stat-label">시스템 가동률</div>
            </div>
            <div className="glass-card stat-card">
              <Layers size={32} className="stat-icon" />
              <div className="stat-value text-gradient">100+</div>
              <div className="stat-label">컴포넌트 확장성</div>
            </div>
            <div className="glass-card stat-card">
              <Zap size={32} className="stat-icon" />
              <div className="stat-value text-gradient">&lt; 0.1s</div>
              <div className="stat-label">인터랙션 지연시간</div>
            </div>
          </div>
        </section>
      )}

      {activeNav === 'nav4' && (
        <section className="content-section animate-fade-in">
          <div className="section-title-box">
            <h2>네비게이션 4 - 문의하기 테스트</h2>
            <p>테스트용 문의 폼 입력란입니다.</p>
          </div>

          <div className="glass-panel form-container">
            {formSubmitted ? (
              <div className="form-success">
                <CheckCircle2 size={48} className="success-icon" />
                <h3>성공적으로 전송되었습니다!</h3>
                <p>테스트 문의가 접수되었습니다.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="test-form">
                <div className="form-group">
                  <label htmlFor="name">이름</label>
                  <input type="text" id="name" placeholder="홍길동" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">이메일</label>
                  <input type="email" id="email" placeholder="example@test.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">문의 내용</label>
                  <textarea id="message" rows={4} placeholder="테스트 메시지를 입력하세요..." required></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  <Send size={16} /> 제출하기
                </button>
              </form>
            )}
          </div>
        </section>
      )}
    </main>
  )
}

export default Body
