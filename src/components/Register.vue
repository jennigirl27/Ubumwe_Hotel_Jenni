<template>
  <div class="booking-page">
    <!-- Hero -->
    <section class="booking-hero">
      <div class="overlay">
        <div class="hero-content">
          <span class="badge">Room Reservation</span>

          <h1>
            Book Your Stay at
            <span>Ubumwe Hotel</span>
          </h1>

          <p>
            Reserve your perfect room and experience luxury,
            comfort, and exceptional hospitality in Gisenyi,
            Rubavu District.
          </p>
        </div>
      </div>
    </section>

    <!-- Booking Form -->
    <section class="booking-section">
      <div class="booking-card">
        <h2>Reservation Details</h2>

        <form @submit.prevent="submitBooking">
          <div class="form-grid">

            <div class="input-group">
              <label>Full Name</label>
              <input
                v-model="booking.fullName"
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div class="input-group">
              <label>Email Address</label>
              <input
                v-model="booking.email"
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div class="input-group">
              <label>Phone Number</label>
              <input
                v-model="booking.phone"
                type="tel"
                placeholder="+250..."
                required
              />
            </div>

            <div class="input-group">
              <label>Room Type</label>
              <select v-model="booking.roomType" required>
                <option value="">Select Room</option>
                <option>Standard Room</option>
                <option>Deluxe Room</option>
                <option>Executive Suite</option>
              </select>
            </div>

            <div class="input-group">
              <label>Check-In Date</label>
              <input
                v-model="booking.checkIn"
                type="date"
                required
              />
            </div>

            <div class="input-group">
              <label>Check-Out Date</label>
              <input
                v-model="booking.checkOut"
                type="date"
                required
              />
            </div>

            <div class="input-group">
              <label>Adults</label>
              <input
                v-model="booking.adults"
                type="number"
                min="1"
                required
              />
            </div>

            <div class="input-group">
              <label>Children</label>
              <input
                v-model="booking.children"
                type="number"
                min="0"
              />
            </div>

          </div>

          <div class="input-group">
            <label>Special Requests</label>
            <textarea
              v-model="booking.notes"
              rows="5"
              placeholder="Any special requests..."
            ></textarea>
          </div>

          <button type="submit" class="submit-btn">
            Reserve Room
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const booking = reactive({
  fullName: '',
  email: '',
  phone: '',
  roomType: '',
  checkIn: '',
  checkOut: '',
  adults: 1,
  children: 0,
  notes: ''
})

const submitBooking = () => {
  alert(
    `Thank you ${booking.fullName}! Your reservation request has been received.`
  )

  console.log(booking)
}
</script>

<style scoped>
.booking-page {
  background: #f8fafc;
  min-height: 100vh;
}

/* HERO */

.booking-hero {
  height: 50vh;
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

.overlay {
  width: 100%;
  padding: 0 8%;
}

.hero-content {
  max-width: 700px;
  color: white;
}

.badge {
  display: inline-block;
  padding: .7rem 1.2rem;
  border-radius: 30px;
  background: rgba(255,255,255,.15);
  margin-bottom: 1rem;
}

.hero-content h1 {
  font-size: 3.5rem;
  line-height: 1.2;
}

.hero-content h1 span {
  display: block;
  color: #fbbf24;
}

.hero-content p {
  margin-top: 1rem;
  line-height: 1.8;
}

/* FORM */

.booking-section {
  padding: 5rem 8%;
}

.booking-card {
  max-width: 1000px;
  margin: auto;
  background: white;
  border-radius: 24px;
  padding: 3rem;
  box-shadow: 0 15px 40px rgba(0,0,0,.08);
}

.booking-card h2 {
  margin-bottom: 2rem;
  text-align: center;
  color: #111827;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2,1fr);
  gap: 1.5rem;
}

.input-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.2rem;
}

.input-group label {
  margin-bottom: .5rem;
  font-weight: 600;
  color: #374151;
}

input,
select,
textarea {
  padding: 1rem;
  border: 1px solid #dbe3ea;
  border-radius: 12px;
  font-size: .95rem;
  outline: none;
  transition: .3s;
}

input:focus,
select:focus,
textarea:focus {
  border-color: #fbbf24;
  box-shadow: 0 0 0 4px rgba(251,191,36,.15);
}

.submit-btn {
  width: 100%;
  margin-top: 1rem;
  border: none;
  background: linear-gradient(
    135deg,
    #fbbf24,
    #d97706
  );
  color: white;
  padding: 1rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
}

.submit-btn:hover {
  opacity: .95;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .hero-content h1 {
    font-size: 2.5rem;
  }

  .booking-card {
    padding: 2rem;
  }
}
</style>