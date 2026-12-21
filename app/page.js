
const products = [
  {
    name: "Valeronitrile",
    cas: "110-59-8",
    moq: "1000 Kgs",
    color: "Clear colorless liquid",
    packaging: "170 Kgs",
    type: "HDPE Drums",
    category: "Chemical Intermediate",
    symbol: "VL",
  },
  {
    name: "N,N-Carbonyl Diimidazole",
    cas: "530-62-1",
    moq: "500 Kgs",
    color: "White crystalline powder",
    packaging: "25 Kgs",
    type: "HDPE Containers",
    category: "Chemical Intermediate",
    symbol: "CD",
  },
  {
    name: "1,2,3,9 Tetra Hydro Corbozole",
    cas: "27387-31-1",
    moq: "1000 Kgs",
    color: "White",
    packaging: "25 Kgs",
    type: "Polydhin Bags",
    category: "Chemical Intermediate",
    symbol: "TH",
  },
  {
    name: "3-Hydroxy Acetophenone",
    cas: "121-71-1",
    moq: "1000 Kgs",
    color: "White",
    packaging: "25 Kgs",
    type: "Polydhin Bags",
    category: "Chemical Intermediate",
    symbol: "HA",
  },
];

function Header() {
  return (
    <header className="header">
      <div className="container nav">
        <a href="#" className="brand">
          <span className="brand-icon">D</span>
          <span>
            <strong>DIVINE PHARMA</strong>
            <small>PHARMACEUTICAL CHEMICALS</small>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Send Inquiry ↗
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow"></div>

      <div className="container hero-content">
        <div className="hero-copy">
          <div className="eyebrow">
            <span></span>
            PHARMACEUTICAL CHEMICAL SUPPLIER
          </div>

          <h1>
            Quality Chemicals.
            <br />
            <span>Trusted Partnerships.</span>
          </h1>

          <p>
            Divine Pharma is focused on supplying pharmaceutical
            chemicals and intermediates to businesses with an
            emphasis on quality, reliability and professional service.
          </p>

          <div className="hero-actions">
            <a href="#products" className="primary-button">
              Explore Products →
            </a>

            <a href="#about" className="secondary-button">
              Discover Divine Pharma
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line"></span>
            Pharmaceutical Chemical Supply
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle circle-one"></div>
          <div className="visual-circle circle-two"></div>

          <div className="hero-card">
            <div className="molecule">✣</div>
            <span>DIVINE PHARMA</span>
            <h2>Science. Quality. Trust.</h2>
            <p>Pharmaceutical Chemical Intermediates</p>
            <div className="visual-footer">
              <span>QUALITY FOCUSED</span>
              <span>EST. PHARMA SUPPLY</span>
            </div>
          </div>

          <div className="floating-label">
            <span className="label-dot"></span>
            Product Portfolio
            <strong>Explore Our Range</strong>
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <div className="container bottom-inner">
          <span>PHARMACEUTICAL CHEMICALS</span>
          <span>QUALITY FOCUSED SUPPLY</span>
          <span>BUSINESS PARTNERSHIPS</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section" id="about">
      <div className="container about-grid">
        <div>
          <span className="section-label">ABOUT OUR COMPANY</span>
          <h2>
            Building trusted connections in
            <span> pharmaceutical chemicals.</span>
          </h2>
        </div>

        <div className="about-copy">
          <p>
            Divine Pharma provides a range of pharmaceutical
            chemicals and intermediates for business customers.
            We aim to make product discovery and business inquiries
            simple and convenient.
          </p>
          <a href="#contact" className="text-link">
            Connect with our team →
          </a>
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="products section" id="products">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-label">OUR PRODUCT RANGE</span>
            <h2>Featured Products</h2>
            <p>
              Explore our pharmaceutical chemical product portfolio.
            </p>
          </div>

          <span className="product-count">
            {products.length} PRODUCTS
          </span>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.cas}>
              <div className="product-art">
                <span className="product-symbol">
                  {product.symbol}
                </span>
                <span className="product-category">
                  {product.category}
                </span>
              </div>

              <div className="product-info">
                <span className="cas-number">
                  CAS NO: {product.cas}
                </span>

                <h3>{product.name}</h3>

                <div className="product-details">
                  <div>
                    <span>Minimum Order Quantity</span>
                    <strong>{product.moq}</strong>
                  </div>

                  <div>
                    <span>Color</span>
                    <strong>{product.color}</strong>
                  </div>

                  <div>
                    <span>Packaging Size</span>
                    <strong>{product.packaging}</strong>
                  </div>

                  <div>
                    <span>Packaging Type</span>
                    <strong>{product.type}</strong>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="inquiry-link"
                >
                  Enquire About Product <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact-box">
          <div>
            <span className="section-label">
              BUSINESS ENQUIRIES
            </span>
            <h2>Looking for a reliable chemical supply partner?</h2>
            <p>
              Contact Divine Pharma to discuss product
              availability and your business requirements.
            </p>
          </div>

          <a href="mailto:info@divinepharma.com" className="primary-button">
            Contact Us →
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#" className="brand footer-brand">
          <span className="brand-icon">D</span>
          <span>
            <strong>DIVINE PHARMA</strong>
            <small>PHARMACEUTICAL CHEMICALS</small>
          </span>
        </a>

        <p>
          © {new Date().getFullYear()} Divine Pharma.
          All rights reserved.
        </p>

        <a href="#products">Explore Products ↑</a>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
