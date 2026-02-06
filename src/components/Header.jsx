import React from "react";

function Header() {
 return (
   <header style={{ backgroundColor: '#FFFFFF', padding: '20px 159px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
     <img src="./public/image.svg" alt="logo" style={{height: '37px' }}/>
     <nav style={{ display: 'flex', gap: '15px' }}>
       <a href="#home" style={{ margin: '0 10px', color: '#33383F', textDecoration: 'none' }}>Features</a>
       <a href="#about" style={{ margin: '0 10px', color: '#33383F', textDecoration: 'none' }}>Pricing</a>
       <a href="#contact" style={{ margin: '0 10px', color: '#33383F', textDecoration: 'none' }}>Integrations</a>
      <a href="#contact" style={{ margin: '0 10px', color: '#33383F', textDecoration: 'none' }}>Learn</a>

     </nav>
     </div>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <a
          href="#signin"
          style={{
            color: '#0070A0',
            textDecoration: 'none',
            fontSize: '15px',
          }}
        >
          Sign in
        </a>
   
     <button style={{ padding: '5px 15px', backgroundColor: '#0070A0', color: 'white', border: 'none'}}>
       Book a demo
     </button>
      </div>
   </header>
 );
}
export default Header;