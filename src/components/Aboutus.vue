<template>
  <div class="about-page">
    <!-- Hero -->
    <section class="about-hero">
      <div class="about-overlay">
        <div class="about-content">
          <span class="badge">About Ubumwe Hotel</span>

          <h1>
            Luxury, Comfort & Hospitality
            <span>in the Heart of Gisenyi</span>
          </h1>

          <p>
            Nestled near the beautiful shores of Lake Kivu, Ubumwe Hotel
            offers an unforgettable experience combining modern comfort,
            exceptional service, and authentic Rwandan hospitality.
          </p>
        </div>
      </div>
    </section>

    <!-- Story -->
    <section class="story-section">
      <div class="story-content">
        <div>
          <h2>Our Story</h2>

          <p>
            Ubumwe Hotel was established with a vision of creating a welcoming
            destination where travelers, families, tourists, and business
            guests can enjoy comfort and elegance while experiencing the beauty
            of Rubavu District.
          </p>

          <p>
            Located in Gisenyi, one of Rwanda’s most attractive tourism
            destinations, our hotel provides a peaceful atmosphere, stunning
            surroundings, and personalized services designed to make every stay
            memorable.
          </p>
        </div>

        <div class="story-card">
          <h3>Why Choose Us?</h3>

          <ul>
            <li>✓ Prime location near Lake Kivu</li>
            <li>✓ Comfortable and modern rooms</li>
            <li>✓ Restaurant with local & international cuisine</li>
            <li>✓ Conference & event facilities</li>
            <li>✓ Professional and friendly staff</li>
            <li>✓ Secure parking & free Wi-Fi</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Mission -->
    <section class="mission-section">
      <div class="section-header">
        <h2>Our Mission & Vision</h2>
      </div>

      <div class="mission-grid">
        <div class="mission-card">
          <div class="icon">🎯</div>
          <h3>Our Mission</h3>

          <p>
            To provide exceptional hospitality, quality accommodation,
            and memorable guest experiences through excellence in service.
          </p>
        </div>

        <div class="mission-card">
          <div class="icon">🌟</div>
          <h3>Our Vision</h3>

          <p>
            To become one of the leading hospitality destinations in Rwanda,
            recognized for comfort, quality, and customer satisfaction.
          </p>
        </div>

        <div class="mission-card">
          <div class="icon">❤️</div>
          <h3>Our Values</h3>

          <p>
            Hospitality, Integrity, Excellence, Respect, and Commitment
            to guest satisfaction.
          </p>
        </div>
      </div>
    </section>

    <!-- Statistics -->
    <section class="stats-section">
      <div class="stat-card">
        <h2>50+</h2>
        <p>Luxury Rooms</p>
      </div>

      <div class="stat-card">
        <h2>1000+</h2>
        <p>Happy Guests</p>
      </div>

      <div class="stat-card">
        <h2>4.9★</h2>
        <p>Guest Rating</p>
      </div>

      <div class="stat-card">
        <h2>24/7</h2>
        <p>Guest Support</p>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <h2>Experience Ubumwe Hotel Today</h2>

      <p>
        Discover comfort, elegance, and unforgettable hospitality in
        Rubavu District, Gisenyi.
      </p>

      <router-link to="/register" class="cta-btn">
        Book Your Stay
      </router-link>
    </section>
  </div>
</template>

<style scoped>
.about-page {
  background: #fff;
}

/* HERO */

.about-hero {
  height: 70vh;
  background:
    linear-gradient(
      rgba(0,0,0,.55),
      rgba(0,0,0,.65)
    ),
    url("https://images.trvl-media.com/lodging/23000000/22130000/22122600/22122505/9daef299.jpg");
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
}

.about-overlay {
  width: 100%;
  padding: 0 8%;
}

.about-content {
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

.about-content h1 {
  font-size: 4rem;
  line-height: 1.2;
  margin-bottom: 1rem;
}

.about-content h1 span {
  display: block;
  color: #fbbf24;
}

.about-content p {
  font-size: 1.1rem;
  line-height: 1.8;
}

/* STORY */

.story-section {
  padding: 6rem 8%;
}

.story-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 3rem;
}

.story-content h2 {
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
}

.story-content p {
  color: #64748b;
  line-height: 1.9;
  margin-bottom: 1rem;
}

.story-card {
  background: #f8fafc;
  padding: 2rem;
  border-radius: 20px;
}

.story-card h3 {
  margin-bottom: 1rem;
}

.story-card ul {
  list-style: none;
}

.story-card li {
  margin-bottom: 1rem;
  color: #475569;
}

/* MISSION */

.mission-section {
  background: #f8fafc;
  padding: 6rem 8%;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header h2 {
  font-size: 2.8rem;
}

.mission-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(280px,1fr));
  gap: 2rem;
}

.mission-card {
  background: white;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
}

.icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.mission-card p {
  color: #64748b;
  line-height: 1.7;
}

/* STATS */

.stats-section {
  padding: 5rem 8%;
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(220px,1fr));
  gap: 1.5rem;
}

.stat-card {
  background: white;
  text-align: center;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,.08);
}

.stat-card h2 {
  color: #d97706;
  font-size: 2.5rem;
}

.stat-card p {
  color: #64748b;
}

/* CTA */

.cta-section {
  margin: 4rem 8%;
  padding: 5rem 2rem;
  border-radius: 30px;
  text-align: center;
  background: linear-gradient(
    135deg,
    #fbbf24,
    #d97706
  );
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
  .story-content {
    grid-template-columns: 1fr;
  }

  .about-content h1 {
    font-size: 2.5rem;
  }

  .cta-section h2 {
    font-size: 2rem;
  }
}
</style>