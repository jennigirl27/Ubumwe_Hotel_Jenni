<template>
  <div id="app-container">
    <!-- Navigation -->
    <header class="navbar">
      <router-link to="/" class="logo">
        <span class="logo-icon">🏨</span>
        Ubumwe Hotel
      </router-link>

      <nav class="nav-links">
        <router-link to="/" class="nav-item">Home</router-link>
        <router-link to="/about" class="nav-item">About</router-link>
        <router-link to="/contact" class="nav-item">Contact</router-link>
        <router-link to="/register" class="nav-btn">
          Register
        </router-link>
      </nav>
    </header>

    <!-- Page Content -->
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-brand">
          <h3>Ubumwe Hotel</h3>

        </div>

        <div class="footer-links">
          <h4>Platform</h4>

          <router-link to="/">Home</router-link>
          <router-link to="/about">About</router-link>
          <router-link to="/contact">Contact</router-link>
          <router-link to="/register">Register</router-link>
        </div>

        <div class="footer-dev">
          <h4>Developer</h4>
          <p>Developed by</p>
          <span class="developer-name">
            Jemima Uwineza
          </span>
        </div>
      </div>

      <div class="footer-bottom">
        <p>
          © 2026 Ubumwe Tech Platform. All Rights Reserved.
        </p>
      </div>
    </footer>
  </div>
</template>

<style>
:root {
  --bg-dark: #020617;
  --bg-card: #0f172a;
  --primary: #06b6d4;
  --secondary: #6366f1;
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --border: rgba(255, 255, 255, 0.08);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family:
    Inter,
    Segoe UI,
    sans-serif;
}

body {
  background: var(--bg-dark);
  color: var(--text-main);
}

#app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* NAVBAR */

.navbar {
  position: sticky;
  top: 0;
  z-index: 1000;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 1rem 6%;

  backdrop-filter: blur(18px);
  background: rgba(15, 23, 42, 0.75);

  border-bottom: 1px solid var(--border);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;

  text-decoration: none;
  color: white;

  font-size: 1.4rem;
  font-weight: 800;
}

.logo-icon {
  font-size: 1.6rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-item {
  text-decoration: none;
  color: var(--text-muted);
  font-weight: 500;
  transition: .3s;
}

.nav-item:hover,
.router-link-active.nav-item {
  color: var(--primary);
}

.nav-btn {
  text-decoration: none;
  color: white;
  font-weight: 600;

  padding: .8rem 1.4rem;
  border-radius: 12px;

  background: linear-gradient(
    135deg,
    var(--primary),
    var(--secondary)
  );

  transition: .3s;
}

.nav-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(6, 182, 212, .35);
}

/* MAIN */

.main-content {
  flex: 1;
  padding: 2rem 6%;
}

/* FOOTER */

.footer {
  margin-top: auto;
  background: #0f172a;
  border-top: 1px solid var(--border);
}

.footer-content {
  max-width: 1300px;
  margin: auto;

  display: grid;
  grid-template-columns: 2fr 1fr 1fr;

  gap: 3rem;
  padding: 4rem 6%;
}

.footer-brand h3 {
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.footer-brand p {
  color: var(--text-muted);
  line-height: 1.8;
  max-width: 450px;
}

.footer-links h4,
.footer-dev h4 {
  margin-bottom: 1rem;
  color: white;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: .8rem;
}

.footer-links a {
  text-decoration: none;
  color: var(--text-muted);
  transition: .3s;
}

.footer-links a:hover {
  color: var(--primary);
}

.footer-dev p {
  color: var(--text-muted);
}

.developer-name {
  display: inline-block;
  margin-top: .5rem;

  font-size: 1.1rem;
  font-weight: 700;

  background: linear-gradient(
    135deg,
    var(--primary),
    var(--secondary)
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.footer-bottom {
  text-align: center;
  padding: 1.5rem;

  border-top: 1px solid var(--border);
  color: var(--text-muted);
  font-size: .9rem;
}

/* PAGE ANIMATION */

.fade-enter-active,
.fade-leave-active {
  transition: all .35s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* MOBILE */

@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 1rem;
  }

  .nav-links {
    flex-wrap: wrap;
    justify-content: center;
  }

  .footer-content {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .footer-brand p {
    max-width: 100%;
  }
}
</style>