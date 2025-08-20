import './App.css';
import { FaGithubAlt, FaLinkedin } from 'react-icons/fa6';
import MarkdownPreviewer from './components/MarkdownPreviewer';
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <MarkdownPreviewer />
      </header>
      <footer className="App-footer">
        <div className='social-links'>
          <a href="https://github.com/okanozbek" aria-label="GitHub">
            <FaGithubAlt size="24" />
          </a>
          <a href="https://linkedin.com/in/okan-ozbek" aria-label="LinkedIn">
            <FaLinkedin size="24" />
          </a>
        </div>
        <p className='footer-text'>
          © {new Date().getFullYear()} Okan Ozbek. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
