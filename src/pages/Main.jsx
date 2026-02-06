import React from 'react';

function Main() {
 return (
   <main style={{ padding: '20px 155px',  fontFamily: 'Inter', width: '100%' }}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px', marginBottom: '80px' }}>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-start', gap: '24px' }}>
     <h2 style={{ margin: '0', fontSize: '58px', fontWeight: '400', lineHeight: '63.8px', letterSpacing: '0.2px', color: '#1F1F1F', textAlign: 'left'}}>Your everyday tasks, automated.</h2>
     <p style={{fontSize: '20px', fontWeight: '400', lineHeight: '30px', color: '#1F1F1F', letterSpacing: '0.2px', margin: '0', textAlign: 'left'}}>Whirl lets you design and streamline <br /> your everyday tasks and workflows <br />in just a few clicks.</p>
     <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '32px', gap: '24px' }}>
     <button style={{ padding: '8px 32px', backgroundColor: '#0070A0', color: 'white', border: 'none',  }}>
       Book a demo
     </button>
     <a
          href="#learnmore"
          style={{
            color: '#0070A0',
            textDecoration: 'none',
            fontSize: '17px',
            alignItems: 'center',
            justifyContent: 'center',
            display: 'flex',
            gap: '5px',

          }}
        >
          Learn more      <img src="./public/follow.svg" alt="follow" style={{height: '21px', width: '14px' }}/>

        </a>
        </div>
        </div>
        <img src="./public/IMAGE.png" alt="main image" style={{ width: '452px', height: '422px' }} />
   </div>
   <div style={{marginTop: '39px'}}>
    <h3 style={{fontSize: '24px', fontWeight: '400', color: '#1F1F1F', lineHeight: '37.5px'}}>Trusted by 50,000+ companies</h3>
    <div style={{marginBottom: '160px'}}>
        <img src="./public/logo1.svg" alt="logo1" style={{ marginRight: '61px' }}/>
        <img src="./public/logo2.svg" alt="logo2" style={{ marginRight: '61px' }}/>
        <img src="./public/logo3.svg" alt="logo3" style={{ marginRight: '61px' }}/>
        <img src="./public/logo4.svg" alt="logo4"/>
        
    </div>
   </div>
   <div style={{display: 'flex', justifyContent: 'space-between', padding: '0 155px', gap: '32px', textAlign: 'left', marginBottom: '120px' }}>
    <div style={{backgroundColor: '#FAEA73', padding: '32px' }}>
        <img src="./public/IMAGE1.svg" alt="image" />
        <h4 style={{fontSize: '25px', fontWeight: '400', color: '#1F1F1F'}}>Fast. Really fast.</h4>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    </div>
        <div style={{backgroundColor: '#CCEFF6', padding: '32px' }}>
                    <img src="./public/IMAGE2.svg" alt="image" />
            <h4 style={{fontSize: '25px', fontWeight: '400', color: '#1F1F1F'}}>More bang for buck.</h4>
            <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
    <div style={{backgroundColor: '#F7CEDC', padding: '32px' }}>
        <img src="./public/IMAGE3.svg" alt="image" />
        <h4 style={{fontSize: '25px', fontWeight: '400', color: '#1F1F1F'}}>Safe and secure.</h4>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    </div>

   </div>
   <section style={{backgroundColor: '#F7F9FA', width: 'calc(100% + 310px)', marginLeft: '-160px', marginRight: '-155px', padding: '40px 155px', marginBottom: '80px' }}>
    <h2 style={{margin: '0', fontSize: '42px', fontWeight: '400', color: '#1F1F1F', textAlign: 'left'}}>We will take care of everything, <br />so you can get back to relaxing.   </h2>
    <div style={{display: 'flex', alignItems: 'center', marginTop: '10px', gap: '140px' }}>
        <ul style={{listStyleType: 'none', padding: '0', margin: '0', textAlign: 'left', width: '560px' }}>
          <li style={{display: 'flex', alignItems: 'start', gap: '12px', padding: '16px 0', fontSize: '20px', fontWeight: '400', color: '#1F1F1F', lineHeight: '30px', borderTop: '1px solid #C2CDD8'}}>
            <img src="./public/IMAGE-1.svg" alt="image" style={{width: '36px', height: '36px', display: 'block'}} />
            <div>
              <div style={{marginBottom: '8px'}}>Anti-loss technology</div>
              <p style={{margin: 0, color: '#1F1F1F', fontSize: '16px', lineHeight: '22px'}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            </div>
          </li>
          <li style={{display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 0', fontSize: '20px', fontWeight: '400', color: '#1F1F1F', lineHeight: '30px', borderTop: '1px solid #C2CDD8'}}>
            <img src="./public/IMAGE-2.svg" alt="image" style={{width: '36px', height: '36px', display: 'block'}} />
            <span>Exchange easily</span>
          </li>
          <li style={{display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 0', fontSize: '20px', fontWeight: '400', color: '#1F1F1F', lineHeight: '30px', borderTop: '1px solid #C2CDD8'}}>
            <img src="./public/IMAGE-3.svg" alt="image" style={{width: '36px', height: '36px', display: 'block'}} />
            <span>Fully encrypted</span>
          </li>
          <li style={{display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 0', fontSize: '20px', fontWeight: '400', color: '#1F1F1F', lineHeight: '30px', borderTop: '1px solid #C2CDD8', borderBottom: '1px solid #C2CDD8' }}>
            <img src="./public/IMAGE-4.svg" alt="image" style={{width: '36px', height: '36px', display: 'block'}} />
            <span>Plenty of options</span>
          </li>
        </ul>
        <img src="./public/computer.png" alt="computer" width={481} height={479} />
    </div>
   </section>
   <section style={{ display: 'flex', justifyContent: 'space-between',   textAlign: 'left', marginBottom: '120px', alignItems: 'center',  }}>
    <h2 style={{ margin: '0', fontSize: '41px', fontWeight: '400', color: '#1F1F1F', textAlign: 'left', lineHeight: '50.4px', letterSpacing: '0.5px' }}>
        What's Whirl <br /> all about?
    </h2>
    <div style={{ display: 'flex', gap: '32px', justifyContent: 'flex-end', alignItems: 'end' }}>
        <div style={{width: '222px'}}>
            <h3 style={{  fontSize: '25px', fontWeight: '400', color: '#1F1F1F', lineHeight: '31.25px'}}>All on one place.</h3>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
        <div style={{width: '222px'}}>
            <img src="./public/IMAGE_1.svg" alt="image" />
            <h3 style={{fontSize: '25px', fontWeight: '400', color: '#1F1F1F', lineHeight: '31.25px'}}>Get daily alerts.</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
        </div>
        <div style={{width: '222px'}}>
            <img src="./public/IMAGE_2.svg" alt="image" />
            <h3 style={{fontSize: '25px', fontWeight: '400', color: '#1F1F1F', lineHeight: '31.25px'}}>Safe and secure.</h3>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
    </div>
   </section>
   <section style={{ backgroundColor: '#0070A0', width: 'calc(100% + 310px)', marginLeft: '-160px', marginRight: '-155px', display: 'flex', alignItems: 'center',  padding: '80px 155px', marginBottom: '96px', gap: '187px'  }}>
    <img src="./public/IMG.png" alt="image" width={382} height={374} />
   <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center' }}>
    <h2 style={{ color: 'white', fontSize: '42px', fontWeight: '400', lineHeight: '50.4px', margin: '0', marginBottom: '24px', textAlign: 'left' }}>Set, forget, and then <br />track.</h2>
    <p style={{ width: '501px', color: 'white', fontSize: '18px', fontWeight: '400', lineHeight: '25.2px', textAlign: 'left' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
    <ul style={{ listStyleType: 'none', padding: '0', margin: '0', marginTop: '24px', marginBottom: '32px', textAlign: 'left' }}>
        <li style={{ color: 'white', gap: '8px', fontSize: '16px', fontWeight: '400', lineHeight: '25.2px', marginTop: '16px', display: 'flex', alignItems: 'center' }}>
            <img src="./public/Vector.svg" alt="Vector" />
            Understand your options</li>
        <li style={{ color: 'white', gap: '8px', fontSize: '16px', fontWeight: '400', lineHeight: '25.2px', marginTop: '16px', display: 'flex', alignItems: 'center' }}>
            <img src="./public/Vector.svg" alt="Vector" />
            No lock-ins</li>
        <li style={{ color: 'white', gap: '8px', fontSize: '16px', fontWeight: '400', lineHeight: '25.2px', marginTop: '16px', display: 'flex', alignItems: 'center' }}>
            <img src="./public/Vector.svg" alt="Vector" />
            You own the shares</li>
    </ul>
    <button style={{ padding: '8px 32px', backgroundColor: '#0070A0', color: 'white', border: 'none', marginTop: '24px', fontSize: '16px', fontWeight: '400', lineHeight: '27px'  }}>
       Book a demo
     </button>
   </div>
   </section>
   <section style={{ marginBottom: '120px' }}>
    <h2 style={{ fontSize: '42px', fontWeight: '400', color: '#1F1F1F', textAlign: 'left', marginBottom: '18px' }}>Your tasks, automated.</h2>
    <p style={{ fontSize: '18px', fontWeight: '400', color: '#1F1F1F', lineHeight: '27px', textAlign: 'left', marginBottom: '65px' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod <br />tempor incididunt ut labore et dolore magna aliqua.</p>
   <div style={{ display: 'flex', gap: '64px', justifyContent: 'flex-start', alignItems: 'center', textAlign: 'left'  }}>
    <div><img src="./public/img.svg" alt="image" />
            <h3 style={{fontSize: '25px', fontWeight: '400', color: '#1F1F1F', lineHeight: '31.25px'}}>Learn your options.</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
        </div>
 <div><img src="./public/img1.svg" alt="image" />
            <h3 style={{fontSize: '25px', fontWeight: '400', color: '#1F1F1F', lineHeight: '31.25px'}}>Stay informed.</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et doloretro.</p>
        </div>    
         <div><img src="./public/img2.svg" alt="image" />
            <h3 style={{fontSize: '25px', fontWeight: '400', color: '#1F1F1F', lineHeight: '31.25px'}}>Automate it all.</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor ipsum.</p>
        </div>
 <div><img src="./public/img3.svg" alt="image" />
            <h3 style={{fontSize: '25px', fontWeight: '400', color: '#1F1F1F', lineHeight: '31.25px'}}>Stay informed.</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod incididunt ut labore et consectetur.</p>
        </div>   </div>
   </section>
   <section style={{backgroundColor: '#F7F9FA', width: 'calc(100% + 310px)', marginLeft: '-160px', marginRight: '-155px', marginBottom: '96px', padding: '80px 155px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',  maxWidth: '1612px' }}>
        <h2 style={{ fontSize: '42px', fontWeight: '400', color: '#1F1F1F', textAlign: 'left'}}>
            Get smarter, with our blog.
        </h2>
        <a style={{textDecoration:'none', fontSize: '17px', color: '#0070A0', padding: '8px 32px' }} href="http://">See All Posts</a>
    </div>
    <div style={{display: 'flex', textAlign: 'left'}}>
    <div style={{ maxWidth: '355px', backgroundColor: '#FFFFFF', marginRight: '32px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start'  }}>
        <img src="./public/phone.png" alt="phone" width="355px" />
        <p style={{ marginLeft: '24px', display: 'inline-block', fontSize: '12px', fontWeight: '400', color: '#2C90C9', lineHeight: '16px', backgroundColor: '#E6F7FF', padding: '2px 12px 4px 12px' }}>Improvements</p>
    <h3 style={{ marginTop: '8px', marginBottom: '11px', marginLeft: '24px', fontSize: '25px', fontWeight: '400', color: '#1F1F1F', lineHeight: '31.25px' }}>Automating Daily Tasks <br />from Your Phone</h3>
    <p style={{marginLeft: '24px', marginRight: '28px', fontSize: '14px', fontWeight: '400', color: '#1F1F1F', lineHeight: '20px'}}>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
    <p style={{marginBottom: '28px', marginLeft: '24px', fontSize: '12px', fontWeight: '400', color: '#1F1F1F', lineHeight: '20px'}}>April 24, 2022</p>
    </div>
    <div style={{ maxWidth: '355px', backgroundColor: '#FFFFFF', marginRight: '32px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start'  }}>
        <img src="./public/laptop.png" alt="laptop" width="355px" />
        <p style={{ marginLeft: '24px', display: 'inline-block', fontSize: '12px', fontWeight: '400', color: '#2C90C9', lineHeight: '16px', backgroundColor: '#E6F7FF', padding: '2px 12px 4px 12px' }}>Tips & Tricks</p>
    <h3 style={{ marginTop: '8px', marginBottom: '11px', marginLeft: '24px', fontSize: '25px', fontWeight: '400', color: '#1F1F1F', lineHeight: '31.25px' }}>Can You Automate Group <br />Learning?</h3>
    <p style={{marginLeft: '24px', marginRight: '28px', fontSize: '14px', fontWeight: '400', color: '#1F1F1F', lineHeight: '20px'}}>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
    <p style={{marginBottom: '28px', marginLeft: '24px', fontSize: '12px', fontWeight: '400', color: '#1F1F1F', lineHeight: '20px'}}>April 24, 2022</p>
    </div>
    <div style={{ maxWidth: '355px', backgroundColor: '#FFFFFF', display: 'flex', flexDirection: 'column', alignItems: 'flex-start'  }}>
        <img src="./public/deal.png" alt="deal" width="355px" />
        <p style={{ marginLeft: '24px', display: 'inline-block', fontSize: '12px', fontWeight: '400', color: '#2C90C9', lineHeight: '16px', backgroundColor: '#E6F7FF', padding: '2px 12px 4px 12px' }}>News</p>
    <h3 style={{ marginTop: '8px', marginBottom: '11px', marginLeft: '24px', fontSize: '25px', fontWeight: '400', color: '#1F1F1F', lineHeight: '31.25px' }}>Our $3,000,000 B <br />Round Investors</h3>
    <p style={{marginLeft: '24px', marginRight: '28px', fontSize: '14px', fontWeight: '400', color: '#1F1F1F', lineHeight: '20px'}}>Eos ipsum et est quis neque cum. Quis autem est eligendi amet animi eaque. Itaque minus illo delectus vel vitae dolores minus.</p>
    <p style={{marginBottom: '28px', marginLeft: '24px', fontSize: '12px', fontWeight: '400', color: '#1F1F1F', lineHeight: '20px'}}>April 24, 2022</p>
    </div>
    </div>
   </section>
   <section style={{ marginBottom: '80px', marginRight: '155px', paddingLeft: '64px', paddingBottom: '48px', backgroundColor: '#E6F7FF', textAlign: 'left'}}>
    <h2 style={{paddingTop: '64px', fontSize: '42px', fontWeight: '400', color: '#1F1F1F'}}>Get started with Whirl</h2>
    <p style={{fontSize: '18px', fontWeight: '400', marginBottom: '36px'}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, <br />sed do eiusmod tempor incididunt.</p>
   <button style={{backgroundColor: '#0070A0', color: '#fff', border: 'none', padding: '8px 32px'}}>Book a demo</button>
   <div style={{ display: 'flex', gap: '32px', color: '#626A72'}}>
    <p> <img src="./public/Vector1.svg" alt="Vector"/> Free 30-day trial</p>
    <p> <img src="./public/Vector1.svg" alt="Vector"/> No credit-card required</p>
   </div>
   </section>

   </main>
 );
}

export default Main;