<template>
  <div class="home-wrapper">
    <!-- HERO SECTION -->
    <section class="hero-section">
      <div class="hero-overlay">
        <div class="hero-content">
          <span class="location-badge">
            📍 Rubavu District • Gisenyi • Rwanda
          </span>

          <h1>
            Experience Luxury on the
            <span>Beautiful Shores of Lake Kivu</span>
          </h1>

          <p>
            Welcome to Ubumwe Hotel, where elegance meets comfort.
            Enjoy breathtaking lake views, exceptional hospitality,
            fine dining, and unforgettable experiences in the heart
            of Gisenyi.
          </p>

          <div class="hero-buttons">
            <button class="btn-gold">
              Reserve Your Stay
            </button>

            <button class="btn-light">
              View Rooms
            </button>
          </div>

          <div class="hero-stats">
            <div>
              <h3>50+</h3>
              <span>Luxury Rooms</span>
            </div>

            <div>
              <h3>4.9★</h3>
              <span>Guest Rating</span>
            </div>

            <div>
              <h3>24/7</h3>
              <span>Guest Service</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ROOMS SECTION -->
    <section class="rooms-section">
      <div class="section-header">
        <h2>Our Luxury Rooms</h2>
        <p>
          Discover elegant accommodation designed for relaxation,
          comfort and unforgettable memories.
        </p>
      </div>

      <div class="rooms-grid">
        <div
          class="room-card"
          v-for="room in roomCollection"
          :key="room.name"
        >
          <div
            class="room-visual"
            :style="{ background: room.color }"
          >
            <span class="room-icon">
              {{ room.icon }}
            </span>
          </div>

          <div class="room-details">
            <h3>{{ room.name }}</h3>

            <p class="room-description">
              {{ room.description }}
            </p>

            <div class="room-footer">
              <span class="price-tag">
                From ${{ room.price }}/night
              </span>

              <a href="#" class="book-action">
                Book Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- WHY CHOOSE US -->
    <section class="experience-section">
      <div class="section-header">
        <h2>Why Guests Love Ubumwe Hotel</h2>

        <p>
          Designed to provide comfort, luxury and exceptional
          hospitality in one of Rwanda's most beautiful destinations.
        </p>
      </div>

      <div class="experience-grid">
        <div class="experience-card">
          <div class="experience-icon">🌅</div>
          <h3>Lake Kivu Views</h3>
          <p>
            Wake up to breathtaking views of Lake Kivu every morning.
          </p>
        </div>

        <div class="experience-card">
          <div class="experience-icon">🍽️</div>
          <h3>Fine Dining</h3>
          <p>
            Enjoy delicious local and international cuisine.
          </p>
        </div>

        <div class="experience-card">
          <div class="experience-icon">🏊</div>
          <h3>Swimming Pool</h3>
          <p>
            Relax and refresh in our modern outdoor pool.
          </p>
        </div>

        <div class="experience-card">
          <div class="experience-icon">🎉</div>
          <h3>Events & Conferences</h3>
          <p>
            Ideal venue for meetings, weddings and celebrations.
          </p>
        </div>
      </div>
    </section>

    <!-- AMENITIES -->
    <section class="perks-section">
      <div class="section-header">
        <h2>Hotel Amenities</h2>
        <p>
          Everything you need for a memorable and comfortable stay.
        </p>
      </div>

      <div class="perks-grid">
        <div
          class="perk-card"
          v-for="perk in amenities"
          :key="perk.title"
        >
          <div class="perk-icon-wrap">
            {{ perk.icon }}
          </div>

          <h3>{{ perk.title }}</h3>

          <p>
            {{ perk.body }}
          </p>
        </div>
      </div>
    </section>

    <!-- BOOKING CTA -->
    <section class="booking-cta">
      <h2>Your Perfect Stay Awaits</h2>

      <p>
        Book today and experience luxury, comfort and unforgettable
        hospitality at Ubumwe Hotel in Gisenyi.
      </p>

      <button>
        Book Your Room Now
      </button>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Room {
  name: string
  description: string
  price: number
  icon: string
  color: string
}

interface Amenity {
  title: string
  body: string
  icon: string
}

const roomCollection = ref<Room[]>([
  {
    name: 'Standard Room',
    description:
      'Comfortable room with modern amenities and elegant design.',
    price: 60,
    icon: '🛏️',
    color: 'linear-gradient(135deg,#fbbf24,#d97706)'
  },
  {
    name: 'Deluxe Room',
    description:
      'Spacious accommodation with premium furnishings and scenic views.',
    price: 100,
    icon: '⭐',
    color: 'linear-gradient(135deg,#60a5fa,#2563eb)'
  },
  {
    name: 'Executive Suite',
    description:
      'Luxury suite featuring a lounge area and exclusive services.',
    price: 180,
    icon: '👑',
    color: 'linear-gradient(135deg,#34d399,#059669)'
  }
])

const amenities = ref<Amenity[]>([
  {
    title: 'Luxury Rooms',
    body:
      'Elegantly furnished rooms designed for maximum comfort.',
    icon: '🛌'
  },
  {
    title: 'Fine Dining',
    body:
      'Authentic Rwandan and international cuisine.',
    icon: '🍽️'
  },
  {
    title: 'Swimming Pool',
    body:
      'Modern outdoor pool perfect for relaxation.',
    icon: '🏊'
  },
  {
    title: 'Free Wi-Fi',
    body:
      'High-speed internet available throughout the hotel.',
    icon: '📶'
  },
  {
    title: '24/7 Security',
    body:
      'Professional security services around the clock.',
    icon: '🔒'
  },
  {
    title: 'Free Parking',
    body:
      'Secure parking available for all guests.',
    icon: '🚗'
  }
])
</script>

<style scoped>
.home-wrapper {
  background: #ffffff;
}

/* HERO */

.hero-section {
  min-height: 95vh;
  background:
    linear-gradient(
      rgba(0, 0, 0, 0.45),
      rgba(0, 0, 0, 0.65)
    ),
    url("https://images.trvl-media.com/lodging/23000000/22130000/22122600/22122505/9daef299.jpg");
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
}
.hero-overlay {
  width: 100%;
  padding: 0 8%;
}

.hero-content {
  max-width: 750px;
  color: white;
}

.location-badge {
  display: inline-block;
  padding: 0.8rem 1.3rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 50px;
  margin-bottom: 1.5rem;
}

.hero-content h1 {
  font-size: 4.5rem;
  line-height: 1.1;
  margin-bottom: 1.5rem;
}

.hero-content h1 span {
  display: block;
  color: #fbbf24;
}

.hero-content p {
  font-size: 1.2rem;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
}

.btn-gold {
  background: #fbbf24;
  color: #111827;
  border: none;
  padding: 1rem 2rem;
  border-radius: 40px;
  font-weight: 700;
  cursor: pointer;
}

.btn-light {
  background: transparent;
  border: 2px solid white;
  color: white;
  padding: 1rem 2rem;
  border-radius: 40px;
  cursor: pointer;
}

.hero-stats {
  display: flex;
  gap: 3rem;
}

.hero-stats h3 {
  color: #fbbf24;
  font-size: 2rem;
}

.hero-stats span {
  color: rgba(255,255,255,.85);
}

/* COMMON SECTION */

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header h2 {
  font-size: 2.8rem;
  color: #111827;
  margin-bottom: 0.8rem;
}

.section-header p {
  color: #64748b;
}

/* ROOMS */

.rooms-section {
  padding: 6rem 8%;
}

.rooms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(320px,1fr));
  gap: 2rem;
}

.room-card {
  background: white;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 15px 40px rgba(0,0,0,.08);
  transition: .3s;
}

.room-card:hover {
  transform: translateY(-8px);
}

.room-visual {
  height: 220px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.room-icon {
  font-size: 4rem;
}

.room-details {
  padding: 2rem;
}

.room-details h3 {
  margin-bottom: .8rem;
}

.room-description {
  color: #64748b;
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.room-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price-tag {
  color: #d97706;
  font-weight: 700;
}

.book-action {
  color: #111827;
  font-weight: 700;
  text-decoration: none;
}

/* EXPERIENCE */

.experience-section {
  background: #f8fafc;
  padding: 6rem 8%;
}

.experience-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(260px,1fr));
  gap: 2rem;
}

.experience-card {
  background: white;
  border-radius: 18px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0,0,0,.05);
}

.experience-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

/* AMENITIES */

.perks-section {
  padding: 6rem 8%;
}

.perks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(280px,1fr));
  gap: 2rem;
}

.perk-card {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  border: 1px solid #e2e8f0;
  transition: .3s;
}

.perk-card:hover {
  border-color: #fbbf24;
  transform: translateY(-5px);
}

.perk-icon-wrap {
  font-size: 2.8rem;
  margin-bottom: 1rem;
}

.perk-card p {
  color: #64748b;
  line-height: 1.7;
}

/* CTA */

.booking-cta {
  margin: 4rem 8%;
  padding: 5rem 2rem;
  text-align: center;
  border-radius: 30px;
  background:
    linear-gradient(
      135deg,
      #fbbf24,
      #d97706
    );
  color: white;
}

.booking-cta h2 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.booking-cta p {
  max-width: 700px;
  margin: auto;
  margin-bottom: 2rem;
  line-height: 1.8;
}

.booking-cta button {
  background: white;
  color: #111827;
  border: none;
  padding: 1rem 2rem;
  border-radius: 40px;
  font-weight: 700;
  cursor: pointer;
}

/* MOBILE */

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.8rem;
  }

  .hero-buttons {
    flex-direction: column;
  }

  .hero-stats {
    flex-direction: column;
    gap: 1rem;
  }

  .booking-cta h2 {
    font-size: 2rem;
  }
}
</style>