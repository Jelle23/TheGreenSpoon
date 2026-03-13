<script setup>
// Text content stored here (no hardcoding in template)
const logoText = "Green Spoon";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Menu", to: "/menu" },
  { label: "Contact", to: "/contact" }
];

const bookNowText = "Book Now";
</script>

<template>
  <nav class="navbar">
    <div class="container">

      <!-- Logo -->
      <div class="logo">
        <a href="#home">{{ logoText }}</a>
      </div>

      <!-- Nav Links -->
      <ul class="nav-links">
        <li v-for="item in navLinks" :key="item.label">
          <router-link :to="item.to">{{ item.label }}</router-link>
        </li>
      </ul>

      <!-- Button -->
      <div class="bookNow">
        <button>{{ bookNowText }}</button>
      </div>

    </div>
  </nav>
</template>

<style scoped>
.navbar {
  width: 100%;
  background: transparent;
  padding: 35px 75px;
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo a {
  font-size: 1.4rem;
  font-weight: 700;
  color: white;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-size: 1rem;
}

.nav-links a:hover {
  color: #cba97c;
}

.bookNow button {
  padding: 10px 35px;
  border-radius: 20px;
  background-color: #000000;
  border: 2px solid #ffffff;
  color: #ffffff;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  transition: 0.2s;
}

.bookNow button:hover {
  background: #cba97c;
}
</style>
