<script setup>
const subtitle = "Fresh, Local";
const title = "Nourishing body and soul, together.";
const description = "Experience the vibrant flavors of locally-sourced ingredients, crafted into dishes that celebrate nature's bounty and promote well-being.";
const buttonText = "View Menu";

import HeroImage from "@/assets/images/HeroImage.png";
import HeroBackground from "@/assets/images/HeroBackground.png";
</script>

<template>
  <section class="hero">
    <div class="hero-text">
      <p class="subtitle">{{ subtitle }}</p>
      <h1 class="title">{{ title }}</h1>
      <p class="description">{{ description }}</p>
      <button class="menu-btn">{{ buttonText }}</button>
    </div>

    <div class="hero-image">
      <img class="main-img" :src="HeroImage" alt="Hero Image">
      <img class="bg-img" :src="HeroBackground" alt="Hero Background">
    </div>

  </section>
</template>

<style scoped>
.hero {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 3rem;
  padding: 0 40px;
  color: white;
  background-color: #2b2b2b; 
  border-radius: 20px; 
  padding: 30px 40px;
}

.hero-text {
  max-width: 350px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.subtitle {
  font-size: 1.2rem;
  opacity: 0.8;
}

.title {
  font-size: 3.5rem;
  font-weight: 500;
  line-height: 1;
}

.description {
  font-size: 1rem;
  line-height: 1.6;
  opacity: 0.9;
}

.menu-btn {
  padding: 12px 24px;
  background: #cba97c;
  color: #ffffff;
  border: none;
  border-radius: 20px;
  font-size: 1rem;
  cursor: pointer;
  width: fit-content;
  font-weight: 600;
  transition: 0.2s;
}

.menu-btn:hover {
  background: #000000;
}

.hero-image {
  flex: 1;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.bg-img {
  position: absolute;
  width: 600px;
  z-index: 1;
}

.main-img {
  width: 350px;
  position: relative;
  z-index: 2;
}
</style>
