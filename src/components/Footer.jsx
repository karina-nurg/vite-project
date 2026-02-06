import React from "react";

function Footer() {
 return (
   <footer style={{ padding: '0px 155px', color: 'black', textAlign: 'left', marginTop: '20px' }}>
     <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '64px', borderBottom: '1px solid #DEE5EB', paddingTop: '48px', marginBottom: '36px' }}>
      <div style={{fontSize: '14px', fontWeight: '400', lineHeight: '19.6px', color: '#1F1F1F'}}>
        <img src="./public/logo.svg" alt="logo" />
        <p>
          Built by <span style={{color: '#0070A0'}}>Nikolai Bain.</span>
          <br />
          Powered by <span style={{color: '#0070A0'}}>Webflow.</span>
        </p>
        
      </div>
      <div style={{ display: 'flex',  gap: '16px' }}>
          {/* Info */}
      <div style={{ width: '216px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h4
          style={{
            fontSize: '15px',
            fontWeight: '400',
            color: '#1F1F1F',
            marginBottom: '16px',
          }}
        >
          Info
        </h4>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>Features</a>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>Pricing</a>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>Blog</a>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>Support</a>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>Terms & Conditions</a>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>Privacy Policy</a>
      </div>

      {/* Admin */}
      <div style={{ width: '216px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h4
          style={{
            fontSize: '15px',
            fontWeight: '400',
            color: '#1F1F1F',
            marginBottom: '16px',
          }}
        >
          Admin
        </h4>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>Style Guide</a>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>Licenses</a>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>Instructions</a>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>Changelog</a>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>Password</a>
        <a style={{ fontSize: '14px', color: '#626A72', textDecoration: 'none' }}>404</a>
      </div>

      {/* Newsletter */}
      <div style={{ maxWidth: '216px' }}>
        <h4
          style={{
            fontSize: '15px',
            fontWeight: '400',
            color: '#1F1F1F',
            marginBottom: '12px',
          }}
        >
          Newsletter
        </h4>

        <p
          style={{
            fontSize: '16px',
            fontWeight: '400',
            lineHeight: '24px',
            color: '#1F1F1F',
            marginBottom: '33px',
          }}
        >
          Sign up for the latest news, company insights, and Whirl updates.
        </p>

        <div
          style={{ 
          
            display: 'flex',
            alignItems: 'center',
            borderBottom: '1px solid #C2CDD8',
            paddingBottom: '8px',
          }}
        >
          <input
            type="email"
            placeholder="Your email"
            style={{
              border: 'none',
              outline: 'none',
              flex: 1,
              fontSize: '14px',
            }}
          />
          <img src="./footer-vector.svg" alt="vector" />
        </div>
      </div>
      </div>
     </div>
     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '40px' }}>
      <p>© 2022 Whirl. All Rights Reserved. Illustrations by <span style={{color: '#0070A0'}}>Streamline</span></p>
     <div style={{ display: 'flex', gap: '20px' }}>
      <img src="./public/twiter.svg" alt="Twitter" />
      <img src="./public/inst.svg" alt="Instagram" />
      <img src="./public/facebook.svg" alt="Facebook" />
     </div>
     </div>
   </footer>
 );
}

export default Footer;