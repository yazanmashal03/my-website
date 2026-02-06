import React from "react";
import "./App.css";
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import About from './about/About';
import ProjectList from './projects/ProjectList';
import Research from './research/Research';
import Now from './now/Now';
import Drainer from './drainer/Drainer';
import Blog from './blog/Blog';
import BlogPost from './blog/BlogPost';

import { library } from '@fortawesome/fontawesome-svg-core';
import { faBook, faGraduationCap, faRunning, faClock, faMapMarkerAlt, faTachometerAlt, faHeart, faCalendarAlt, faSignInAlt } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin, faStrava } from '@fortawesome/free-brands-svg-icons';

library.add(faBook, faGraduationCap, faRunning, faClock, faMapMarkerAlt, faTachometerAlt, faHeart, faCalendarAlt, faSignInAlt, faGithub, faLinkedin, faStrava);

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <nav>
            <ul>
              <li><Link to="/">HOME</Link></li>
              <li><Link to="/now">NOW</Link></li>
              <li><a href="https://substack.com/@yazanmashal" target="_blank" rel="noopener noreferrer">BLOG</a></li>
              {/* <li><Link to="/blog">BLOG</Link></li> */}
              <li><Link to="/projects">PROJECTS</Link></li>
              <li><a href="/cv.pdf" target="_blank" rel="noopener noreferrer">CV</a></li>
              <li><Link to="/research">RESEARCH</Link></li>
              {/* <li><Link to="/tutoring">TUTORING</Link></li> */}
              {/* <li><Link to="/sporting">SPORTING</Link></li> */}
            </ul>
          </nav>
        </header>
        <main>
        <Routes>
            <Route path="/" element={<About />} />
            <Route path="/now" element={<Now />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:postId" element={<BlogPost />} />
            <Route path="/projects" element={<ProjectList />} />
            <Route path="/research" element={<Research />} />
            {/* <Route path="/tutoring" element={<Tutoring />} /> */}
            <Route path="/drainer" element={<Drainer />} />
            {/* <Route path="/sporting" element={<Sporting />} /> */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;