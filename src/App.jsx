import { useState } from 'react'
import Header from './components/Header'
import Body from './components/Body'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [activeNav, setActiveNav] = useState('nav1')

  const navItems = [
    { id: 'nav1', label: '버튼 1' },
    { id: 'nav2', label: '버튼 2' },
    { id: 'nav3', label: '버튼 3' },
    { id: 'nav4', label: '버튼 4' },
  ]

  return (
    <div className="app-layout">
      {/* Header Area */}
      <Header
        navItems={navItems}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      />

      {/* Body Area */}
      <Body
        activeNav={activeNav}
        navItems={navItems}
      />

      {/* Footer Area */}
      <Footer />
    </div>
  )
}

export default App
