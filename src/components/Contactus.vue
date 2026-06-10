<template>
  <div class="contact-page">
    <section class="contact-hero">
      <div class="contact-overlay">
        <div class="contact-content">
          <span class="badge">Contact Ubumwe Hotel</span>

          <h1>
            Contact Us
            <span>We’re Always Ready to Help</span>
          </h1>

          <p>
            For reservations, inquiries, or support, reach out to UBUMWE HOTEL
            in Gisenyi. We are here to make your stay comfortable and memorable.
          </p>
        </div>
      </div>
    </section>

    <section class="contact-section">
      <div class="contact-grid">
        <div class="contact-card">
          <h3>📍 Hotel Location</h3>
          <p>UBUMWE HOTEL, Gisenyi</p>
        </div>

        <div class="contact-card">
          <h3>📧 Email</h3>
          <p>ubumwehotelreservations@gmail.com</p>
        </div>

        <div class="contact-card">
          <h3>📸 Instagram</h3>
          <p>UBUMWE HOTEL(GISENYI)</p>
        </div>

        <div class="contact-card">
          <h3>📘 Facebook</h3>
          <p>UBUMWE HOTEL,Giseny</p>
        </div>

        <div class="contact-card">
          <h3>🏨 Brand</h3>
          <p>ubumwehotel</p>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <h2>Book Your Stay Now</h2>

      <p>
        Experience comfort, luxury, and hospitality at UBUMWE HOTEL, Gisenyi.
      </p>

      <router-link to="/reservations" class="cta-btn">
        Make Reservation
      </router-link>
    </section>
  </div>
</template>

<style scoped>
.contact-page {
  background: #fff;
}

/* HERO */
.contact-hero {
  height: 65vh;
  background:
    linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.7)),
    url("https://images.trvl-media.com/lodging/23000000/22130000/22122600/22122505/9daef299.jpg");
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
}

.contact-overlay {
  width: 100%;
  padding: 0 8%;
}

.contact-content {
  max-width: 700px;
  color: white;
}

.badge {
  display: inline-block;
  background: rgba(255,255,255,.15);
  padding: .7rem 1.2rem;
  border-radius: 30px;
  margin-bottom: 1rem;
}

.contact-content h1 {
  font-size: 4rem;
  line-height: 1.2;
  margin-bottom: 1rem;
}

.contact-content h1 span {
  display: block;
  color: #fbbf24;
}

.contact-content p {
  font-size: 1.1rem;
  line-height: 1.8;
}

/* GRID */
.contact-section {
  padding: 6rem 8%;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.contact-card {
  background: #f8fafc;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  transition: 0.3s;
}

.contact-card:hover {
  transform: translateY(-6px);
}

.contact-card h3 {
  margin-bottom: 1rem;
}

.contact-card p {
  color: #64748b;
}

/* CTA */
.cta-section {
  margin: 4rem 8%;
  padding: 5rem 2rem;
  border-radius: 30px;
  text-align: center;
  background: linear-gradient(135deg, #fbbf24, #d97706);
  color: white;
}

.cta-section h2 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.cta-section p {
  margin-bottom: 2rem;
}

.cta-btn {
  display: inline-block;
  text-decoration: none;
  background: white;
  color: #111827;
  padding: 1rem 2rem;
  border-radius: 40px;
  font-weight: 700;
}

@media (max-width: 768px) {
  .contact-content h1 {
    font-size: 2.5rem;
  }

  .cta-section h2 {
    font-size: 2rem;
  }
}
</style>