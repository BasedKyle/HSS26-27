import { BrowserRouter, Route, NavLink, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';

function App() {
  return (
    <BrowserRouter>
      <div className="page">
        <header className="header">
          <div className="header__logo"><a href="https://kitsunekyle.ru" target="_blank" style={{ textDecoration: "none" }} rel="noopener noreferrer">🦊</a></div>

          <nav className="header__nav">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>

          <div className="header__spacer" aria-hidden="true" />
        </header>

        <div className="content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </div>

        <footer className="footer">
          <span><p>Powered by <a href="https://kitsunekyle.ru" target="_blank" style={{ color: '#b900a7'}} rel="noopener noreferrer">kitsunekyle</a> 🦊</p></span>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;