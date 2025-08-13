import React from 'react';

function Contact() {
  return (
    <div className="container">
      <div className="contact-page">
        <h1 className="page-title">Contact Us</h1>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-header">
              <h2>Get in Touch</h2>
              <p className="info-subtitle">Have questions about our stall booking system? We're here to help!</p>
            </div>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="contact-text">
                  <h3>Email</h3>
                  <p>support@stallbooker.com</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="contact-text">
                  <h3>Phone</h3>
                  <p>+91 9876543210</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="contact-text">
                  <h3>Address</h3>
                  <p>123 Business Street<br />City Center, 500001<br />Tamilnadu, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="team-section">
            <div className="team-header">
              <h2>Meet Our Team</h2>
              <p className="team-subtitle">The talented individuals behind StallBooker</p>
            </div>
            
            <div className="team-member">
              <div className="team-banner">
                <h3>Team-4</h3>
              </div>
              <div className="member-details">
                <div className="team-list">
                  <h4>Team Members</h4>
                  <div className="member-grid">
                    <div className="member-card">
                      <div className="member-avatar">SS</div>
                      <p>Shyam</p>
                    </div>
                    <div className="member-card">
                      <div className="member-avatar">MB</div>
                      <p>MADHU</p>
                    </div>
                    <div className="member-card">
                      <div className="member-avatar">SN</div>
                      <p>NITHIN</p>
                    </div>
                    <div className="member-card">
                      <div className="member-avatar">KI</div>
                      <p>KISHORE</p>
                    </div>
                    <div className="member-card">
                      <div className="member-avatar">4</div>
                      <p>TEAM -4 </p>
                    </div>
                  </div>
                </div>
                <div className="team-contact">
                  <i className="fas fa-envelope"></i>
                  <p className="team-email">team4@stallbooker.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact; 