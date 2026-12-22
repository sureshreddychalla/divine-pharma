
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  // PRODUCT STATES
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // INQUIRY STATES
  const [inquiry, setInquiry] = useState({
    customer_name: "",
    company_name: "",
    email: "",
    phone: "",
    product_id: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [inquiryError, setInquiryError] = useState("");

  // LOAD PRODUCTS FROM SUPABASE
  useEffect(() => {
    async function loadProducts() {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .limit(6);

        if (error) {
          throw error;
        }

        setProducts(data || []);
      } catch (error) {
        console.error("Products error:", error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // PRODUCT NAME
  const getProductName = (product, index) =>
    product.product_name ||
    product.name ||
    product.title ||
    `Product ${index + 1}`;

  // PRODUCT DESCRIPTION
  const getProductDescription = (product) =>
    product.description ||
    product.details ||
    product.category ||
    "Contact us for product specifications and availability.";

  // UPDATE INQUIRY FORM
  const handleInquiryChange = (e) => {
    const { name, value } = e.target;

    setInquiry((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // SELECT PRODUCT FOR INQUIRY
  const handleProductInquiry = (product) => {
    setInquiry((previous) => ({
      ...previous,
      product_id: product.id ? String(product.id) : "",
    }));

    setInquiryMessage("");
    setInquiryError("");

    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // SUBMIT CUSTOMER INQUIRY
  const handleInquirySubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setInquiryMessage("");
    setInquiryError("");

    const inquiryData = {
      customer_name: inquiry.customer_name.trim(),
      company_name: inquiry.company_name.trim() || null,
      email: inquiry.email.trim(),
      phone: inquiry.phone.trim() || null,
      product_id: inquiry.product_id || null,
      message: inquiry.message.trim(),
    };

    try {
      const { error } = await supabase
        .from("inquiries")
        .insert([inquiryData]);

      if (error) {
        throw error;
      }

      setInquiryMessage(
        "Thank you! Your inquiry has been submitted successfully. Our team will contact you soon."
      );

      setInquiry({
        customer_name: "",
        company_name: "",
        email: "",
        phone: "",
        product_id: "",
        message: "",
      });
    } catch (error) {
      console.error("Inquiry submission error:", error);

      setInquiryError(
        error.message ||
          "Unable to submit your inquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* HEADER */}

      <header className="header">
        <div className="container nav">

          <a href="#home" className="brand">
            <div className="brand-icon">D</div>

            <div>
              <strong>DIVINE PHARMA</strong>
              <small>QUALITY · TRUST · EXCELLENCE</small>
            </div>
          </a>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#products">Products</a>
            <a href="#quality">Quality Policy</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="nav-button">
            Get in Touch
          </a>

        </div>
      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero" id="home">

          <div className="hero-glow" />

          <div className="container hero-content">

            <div className="hero-copy">

              <div className="eyebrow">
                <span />
                YOUR TRUSTED PHARMA PARTNER
              </div>

              <h1>
                Advancing Healthcare Through
                <span> Quality & Innovation.</span>
              </h1>

              <p>
                Divine Pharma is focused on manufacturing and
                marketing quality Bulk Active Pharmaceutical
                Ingredients and key intermediates for domestic
                and global markets.
              </p>

              <div className="hero-actions">

                <a href="#products" className="primary-button">
                  Explore Products →
                </a>

                <a href="#about" className="secondary-button">
                  Discover More
                </a>

              </div>

              <div className="hero-note">
                <span className="note-line" />
                COMMITTED TO QUALITY AND TRUST
              </div>

            </div>

            <div className="hero-visual">

              <div className="visual-circle circle-one" />
              <div className="visual-circle circle-two" />

              <div className="hero-card">

                <div className="molecule">✣</div>

                <span>DIVINE PHARMA</span>

                <h2>
                  Quality
                  <br />
                  You Can Trust.
                </h2>

                <p>
                  Excellence in pharmaceutical solutions.
                </p>

                <div className="visual-footer">
                  <span>QUALITY</span>
                  <span>INTEGRITY</span>
                  <span>TRUST</span>
                </div>

              </div>

              <div className="floating-label">
                <span className="label-dot" />
                Our Commitment
                <strong>Quality First</strong>
              </div>

            </div>

          </div>

          <div className="hero-bottom">
            <div className="container bottom-inner">
              <span>BULK ACTIVE PHARMACEUTICAL INGREDIENTS</span>
              <span>API INTERMEDIATES</span>
              <span>DOMESTIC & GLOBAL MARKETS</span>
            </div>
          </div>

        </section>

        {/* ABOUT DIVINE PHARMA */}

        <section className="section about" id="about">

          <div className="container about-grid">

            <div>
              <span className="section-label">
                ABOUT DIVINE PHARMA
              </span>

              <h2>
                Driving Pharmaceutical
                <span> Quality & Innovation.</span>
              </h2>
            </div>

            <div className="about-copy">

              <p>
                Divine Pharma has been focused on the manufacturing
                and marketing of Bulk Active Pharmaceutical
                Ingredients (Bulk Drugs) and key intermediates
                for APIs, serving both domestic and global markets.
              </p>

              <p>
                Based in Hyderabad, Telangana, Divine Pharma
                specializes in the manufacturing of Valeronitrile,
                N,N-Carbonyl Diimidazole (CDI), and
                Cis-Bromo Benzoate.
              </p>

              <a href="#products" className="text-link">
                Explore Our Products →
              </a>

            </div>

          </div>

        </section>

        {/* MANUFACTURING PRODUCTS */}

        <section className="section products" id="products">

          <div className="container">

            <div className="section-heading">

              <div>

                <span className="section-label">
                  OUR PRODUCT PORTFOLIO
                </span>

                <h2>Our Manufacturing Products</h2>

                <p>
                  Explore our range of pharmaceutical chemicals
                  and API intermediates.
                </p>

              </div>

              <div className="product-count">
                {products.length} PRODUCTS
              </div>

            </div>

            {loading ? (

              <p className="product-status">
                Loading products...
              </p>

            ) : error ? (

              <p className="product-status error-text" role="alert">
                Unable to load products. Please check the
                database permissions and try again.
              </p>

            ) : products.length === 0 ? (

              <p className="product-status">
                No products are currently available.
                Please check back soon.
              </p>

            ) : (

              <div className="product-grid">

                {products.map((product, index) => (

                  <article
                    className="product-card"
                    key={product.id || index}
                  >

                    <div className="product-art">

                      <div className="product-symbol">D+</div>

                      <span className="product-category">
                        PHARMA PRODUCT
                      </span>

                    </div>

                    <div className="product-info">

                      <span className="cas-number">
                        {product.cas_number
                          ? `CAS: ${product.cas_number}`
                          : "DIVINE PHARMA"}
                      </span>

                      <h3>
                        {getProductName(product, index)}
                      </h3>

                      <div className="product-details">

                        <div>
                          <span>Category</span>
                          <strong>
                            {product.category || "Pharmaceutical"}
                          </strong>
                        </div>

                        <div>
                          <span>Grade</span>
                          <strong>
                            {product.grade || "Contact for details"}
                          </strong>
                        </div>

                      </div>

                      <p className="product-description">
                        {getProductDescription(product)}
                      </p>

                      <button
                        type="button"
                        className="inquiry-link"
                        onClick={() => handleProductInquiry(product)}
                      >
                        Enquire About Product <span>→</span>
                      </button>

                    </div>

                  </article>

                ))}

              </div>

            )}

          </div>

        </section>

        {/* QUALITY POLICY */}

        <section className="section quality-section" id="quality">

          <div className="container">

            <div className="quality-heading">

              <span className="section-label">
                OUR COMMITMENT
              </span>

              <h2>
                Quality <span>Policy</span>
              </h2>

              <p>
                At Divine Pharma, our core values guide everything
                we do. We believe that strong values create a
                foundation for quality, responsibility, and
                continuous improvement.
              </p>

            </div>

            <div className="quality-values">

              <div className="quality-value-card">
                <span className="quality-number">01</span>
                <div className="quality-icon">01</div>
                <h3>Teamwork</h3>
                <p>
                  Working together with shared goals and
                  collective commitment.
                </p>
              </div>

              <div className="quality-value-card">
                <span className="quality-number">02</span>
                <div className="quality-icon">02</div>
                <h3>Mutual Respect</h3>
                <p>
                  Valuing every individual and building
                  relationships through respect.
                </p>
              </div>

              <div className="quality-value-card">
                <span className="quality-number">03</span>
                <div className="quality-icon">03</div>
                <h3>Responsibility</h3>
                <p>
                  Taking ownership of our actions and
                  commitments.
                </p>
              </div>

              <div className="quality-value-card">
                <span className="quality-number">04</span>
                <div className="quality-icon">04</div>
                <h3>Innovation</h3>
                <p>
                  Encouraging new ideas and continuous
                  improvement.
                </p>
              </div>

              <div className="quality-value-card">
                <span className="quality-number">05</span>
                <div className="quality-icon">05</div>
                <h3>Excellence</h3>
                <p>
                  Striving for high standards in our work
                  and customer relationships.
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* CUSTOMER INQUIRY SECTION */}

        <section className="section inquiry-section" id="contact">

          <div className="container inquiry-container">

            <div className="inquiry-heading">

              <span className="section-label">
                LET'S WORK TOGETHER
              </span>

              <h2>
                Let's Discuss Your
                <span> Requirements.</span>
              </h2>

              <p>
                Contact Divine Pharma for pharmaceutical products,
                API intermediates and business enquiries.
                Our team looks forward to connecting with you.
              </p>

            </div>

            <div className="inquiry-layout">

              {/* CONTACT INFORMATION */}

              <div className="inquiry-info">

                <h3>Why Contact Divine Pharma?</h3>

                <p>
                  We are committed to providing quality
                  pharmaceutical solutions and building
                  long-term business relationships.
                </p>

                <div className="inquiry-feature">

                  <span>01</span>

                  <div>
                    <h4>Quality Focus</h4>
                    <p>
                      Commitment to pharmaceutical quality.
                    </p>
                  </div>

                </div>

                <div className="inquiry-feature">

                  <span>02</span>

                  <div>
                    <h4>Product Information</h4>
                    <p>
                      Get details about our product portfolio.
                    </p>
                  </div>

                </div>

                <div className="inquiry-feature">

                  <span>03</span>

                  <div>
                    <h4>Business Support</h4>
                    <p>
                      Discuss your domestic and global requirements.
                    </p>
                  </div>

                </div>

              </div>

              {/* INQUIRY FORM */}

              <form
                className="inquiry-form"
                onSubmit={handleInquirySubmit}
              >

                <h3>Send Your Inquiry</h3>

                <p>Fill in the details below.</p>

                <div className="form-grid">

                  <div className="form-group">

                    <label htmlFor="customer_name">
                      Full Name *
                    </label>

                    <input
                      id="customer_name"
                      type="text"
                      name="customer_name"
                      placeholder="Enter your full name"
                      minLength={2}
                      maxLength={100}
                      required
                      value={inquiry.customer_name}
                      onChange={handleInquiryChange}
                    />

                  </div>

                  <div className="form-group">

                    <label htmlFor="company_name">
                      Company Name
                    </label>

                    <input
                      id="company_name"
                      type="text"
                      name="company_name"
                      placeholder="Enter company name"
                      maxLength={150}
                      value={inquiry.company_name}
                      onChange={handleInquiryChange}
                    />

                  </div>

                  <div className="form-group">

                    <label htmlFor="email">
                      Email Address *
                    </label>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="Enter email address"
                      maxLength={254}
                      required
                      value={inquiry.email}
                      onChange={handleInquiryChange}
                    />

                  </div>

                  <div className="form-group">

                    <label htmlFor="phone">
                      Phone Number
                    </label>

                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      maxLength={30}
                      value={inquiry.phone}
                      onChange={handleInquiryChange}
                    />

                  </div>

                  <div className="form-group full-width">

                    <label htmlFor="product_id">
                      Select Product
                    </label>

                    <select
                      id="product_id"
                      name="product_id"
                      value={inquiry.product_id}
                      onChange={handleInquiryChange}
                    >

                      <option value="">
                        Select a product
                      </option>

                      {products.map((product, index) => (

                        <option
                          key={product.id || index}
                          value={product.id || ""}
                          disabled={!product.id}
                        >
                          {getProductName(product, index)}
                        </option>

                      ))}

                    </select>

                  </div>

                  <div className="form-group full-width">

                    <label htmlFor="message">
                      Inquiry Message *
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      placeholder="Describe your product requirements..."
                      rows={5}
                      minLength={5}
                      maxLength={5000}
                      required
                      value={inquiry.message}
                      onChange={handleInquiryChange}
                    />

                  </div>

                </div>

                {inquiryMessage && (

                  <div className="inquiry-success" role="status">
                    {inquiryMessage}
                  </div>

                )}

                {inquiryError && (

                  <div className="inquiry-error" role="alert">
                    {inquiryError}
                  </div>

                )}

                <button
                  type="submit"
                  className="primary-button inquiry-submit"
                  disabled={submitting}
                >

                  {submitting
                    ? "Submitting..."
                    : "Submit Inquiry →"}

                </button>

              </form>

            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <div className="container footer-inner">

          <a href="#home" className="brand">

            <div className="brand-icon">D</div>

            <div>
              <strong>DIVINE PHARMA</strong>
              <small>QUALITY · TRUST · EXCELLENCE</small>
            </div>

          </a>

          <p>
            © 2026 Divine Pharma. All rights reserved.
          </p>

          <a href="#home">
            Back to Top ↑
          </a>

        </div>

      </footer>

    </>
  );
}
