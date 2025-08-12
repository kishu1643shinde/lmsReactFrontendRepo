import React from 'react';

function Footer() {
  return (
    <footer className="footer text-white" style={{backgroundColor: '#121212', color: '#fff', padding: '40px 0 20px 0', fontFamily: 'Segoe UI, sans-serif'}}>
      <div className="container">
        <div className="row">
          {/* Library Info */}
          <div className="col-md-4 mb-4">
            <h5 className="footer-title" style={{fontWeight: 600, marginBottom: 15}}><i className="bi bi-book-half"></i> Digital Library</h5>
            <p>Empowering minds through knowledge. Explore thousands of books and resources online, anytime.</p>
            <p className="mb-1"><strong>Address:</strong> 456 Knowledge Ave, EduCity, IN 400001</p>
            <p className="mb-1"><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Email:</strong> support@digitallibrary.com</p>
          </div>
          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="footer-title" style={{fontWeight: 600, marginBottom: 15}}>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" style={{color: '#ccc', textDecoration: 'none', fontSize: '0.95rem'}}>Home</a></li>
              <li><a href="#" style={{color: '#ccc', textDecoration: 'none', fontSize: '0.95rem'}}>About Us</a></li>
              <li><a href="#" style={{color: '#ccc', textDecoration: 'none', fontSize: '0.95rem'}}>View Books</a></li>
              <li><a href="#" style={{color: '#ccc', textDecoration: 'none', fontSize: '0.95rem'}}>Login</a></li>
            </ul>
          </div>
          {/* Social & Newsletter (no subscribe form) */}
          <div className="col-md-4 mb-4">
            <h5 className="footer-title" style={{fontWeight: 600, marginBottom: 15}}>Stay Connected</h5>
            <p>Follow us on social media:</p>
            <div className="social-icons mb-3">
              <a href="#" aria-label="Instagram" style={{color: '#ccc', fontSize: '1.2rem', marginRight: 12, transition: 'color 0.3s'}}><i className="bi bi-instagram"></i></a>
              <a href="#" aria-label="LinkedIn" style={{color: '#ccc', fontSize: '1.2rem', marginRight: 12, transition: 'color 0.3s'}}><i className="bi bi-linkedin"></i></a>
              <a href="#" aria-label="Twitter" style={{color: '#ccc', fontSize: '1.2rem', marginRight: 12, transition: 'color 0.3s'}}><i className="bi bi-twitter-x"></i></a>
            </div>
          </div>
        </div>
        {/* Footer Bottom */}
        <div className="footer-bottom text-center mt-4" style={{borderTop: '1px solid #333', marginTop: 30, paddingTop: 10, fontSize: '0.9rem', color: '#aaa'}}>
          &copy; 2025 Digital Library. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
