import SiteHeader from "./components/SiteHeader";
export default function Home(){return <>
<SiteHeader/>
<main>
<section className="hero">
 <div className="hero-grid"></div>
 <div className="wrap hero-inner">
  <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"></span> BUSINESS AUTOMATION & TECHNOLOGY</div>
   <h1>Make business<br/><em>work better.</em></h1>
   <p>We create thoughtful digital solutions that simplify everyday operations, connect your workflows and help your business grow with confidence.</p>
   <div className="hero-actions"><a className="btn primary" href="/contact">Let’s build something <span>↗</span></a><a className="text-link" href="#about">Discover NUVORA <span>↓</span></a></div>
   <div className="hero-note"><span>01</span> Practical technology. Real business impact.</div>
  </div>
  <div className="hero-art"><div className="art-glow"></div><div className="art-card"><div className="art-top"><span>NUVORA / DIGITAL SYSTEMS</span><span>✳</span></div><div className="art-symbol">N<span>.</span></div><div className="art-line"></div><div className="art-bottom"><b>SIMPLIFY</b><b>CONNECT</b><b>GROW</b></div></div><div className="float-tag">Technology with purpose <span>✳</span></div></div>
 </div><a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
</section>

<section className="section about-section" id="about">
 <div className="wrap">
  <div className="section-head"><div className="eyebrow">01 / ABOUT NUVORA</div><div><h2>We believe technology<br/>should make work <em>easier.</em></h2><p>NUVORA is a business technology company focused on building useful software and automation for the way businesses actually operate.</p></div></div>
  <div className="about-bottom"><div className="about-statement">Less manual work.<br/><em>More room to grow.</em></div><div className="about-detail"><p>From everyday operations to customer and workforce workflows, we turn business challenges into clear, practical digital experiences. We listen first, understand the process, and build around what matters.</p><a className="under-link" href="/contact">Get to know us <span>↗</span></a></div></div>
 </div>
</section>

<section className="section industries-section" id="industries">
 <div className="wrap"><div className="section-title-row"><div><div className="eyebrow">02 / INDUSTRIES</div><h2>Built for the way<br/><em>business works.</em></h2></div><p>Every industry has its own challenges. We shape technology around the people, processes and priorities behind each business.</p></div>
  <div className="industry-cards">
   <a className="industry-card" href="/contact?industry=Automobile"><span className="card-number">01 / AUTOMOTIVE</span><span className="industry-icon">↗</span><h3>Automobile<br/>dealerships</h3><p>Enquiries, sales follow-ups and smoother dealership operations.</p><span className="card-link">Explore solutions <b>↗</b></span></a>
   <a className="industry-card" href="/contact?industry=Wholesale"><span className="card-number">02 / DISTRIBUTION</span><span className="industry-icon">⇄</span><h3>Wholesale &<br/>distribution</h3><p>Clearer order workflows, inventory visibility and coordination.</p><span className="card-link">Explore solutions <b>↗</b></span></a>
   <a className="industry-card" href="/contact?industry=Retail"><span className="card-number">03 / COMMERCE</span><span className="industry-icon">⌑</span><h3>Retail<br/>businesses</h3><p>Connected stock, staff routines and customer information.</p><span className="card-link">Explore solutions <b>↗</b></span></a>
   <a className="industry-card" href="/contact?industry=Manufacturing"><span className="card-number">04 / PRODUCTION</span><span className="industry-icon">⌘</span><h3>Manufacturing</h3><p>Practical tools for production, workforce and daily operations.</p><span className="card-link">Explore solutions <b>↗</b></span></a>
  </div>
 </div>
</section>

<section className="section products-section" id="products">
 <div className="wrap"><div className="section-title-row"><div><div className="eyebrow">03 / OUR PRODUCTS</div><h2>Purpose-built tools.<br/><em>Meaningful progress.</em></h2></div><p>Our products are designed to solve specific business problems with simple, dependable experiences.</p></div>
  <div className="featured-product"><div className="product-copy"><div className="product-kicker">NUVORA PRODUCT 01 <span>● PILOT / IN DEVELOPMENT</span></div><h3>Attendly<span>.</span></h3><p>A face-based attendance system designed to make employee check-in, check-out and daily attendance easier to manage.</p><div className="product-tags"><span>Workforce</span><span>Attendance</span><span>Business operations</span></div><a className="btn primary" href="/products/attendly">Discover Attendly <span>↗</span></a></div>
   <div className="product-visual"><div className="visual-window"><div className="window-bar"><i></i><i></i><i></i><span>ATTENDLY / OVERVIEW</span></div><div className="visual-title">Your team,<br/>at a glance.</div><div className="visual-metrics"><div><small>TEAM MEMBERS</small><b>—</b></div><div><small>CHECKED IN</small><b>—</b></div></div><div className="visual-foot">PRODUCT CONCEPT PREVIEW</div></div><div className="visual-orbit">✳</div></div>
  </div>
 </div>
</section>

<section className="process-section"><div className="wrap process-inner"><div><div className="eyebrow">04 / HOW WE WORK</div><h2>Understand first.<br/><em>Build with purpose.</em></h2></div><div className="process-steps"><div><b>01</b><span><strong>Understand</strong><small>We learn your process and identify what can work better.</small></span></div><div><b>02</b><span><strong>Create</strong><small>We design and build a solution around your real needs.</small></span></div><div><b>03</b><span><strong>Improve</strong><small>We refine the experience as your business evolves.</small></span></div></div></div></section>

<section className="final-cta"><div className="wrap"><div className="eyebrow">LET’S START A CONVERSATION</div><h2>Your next step<br/>starts with <em>a better system.</em></h2><a className="btn light" href="/contact">Talk to NUVORA <span>↗</span></a></div></section>
</main>
<footer className="site-footer"><a className="brand" href="/"><span className="brand-mark">✳</span><span>NUVORA</span></a><span>Business Automation & Technology</span><span>© {new Date().getFullYear()} NUVORA</span></footer>
</>}
