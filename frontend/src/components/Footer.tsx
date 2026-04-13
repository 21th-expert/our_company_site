import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">Job<span>Portal</span></div>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
            Connecting talented professionals with great companies. Find your dream job today.
          </p>
        </div>
        <div className="footer-col">
          <h4>For Job Seekers</h4>
          <ul>
            <li><Link to="/jobs">Browse Jobs</Link></li>
            <li><Link to="/jobs?type=Remote">Remote Jobs</Link></li>
            <li><Link to="/jobs?type=Internship">Internships</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><Link to="/contact">Help Center</Link></li>
            <li><Link to="/contact">Privacy Policy</Link></li>
            <li><Link to="/contact">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} JobPortal. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
