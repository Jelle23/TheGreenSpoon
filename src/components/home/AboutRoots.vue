<script setup>
const subtitle = "Our Roots";
const title = "Our Story";
const heading = "Welcome to The Green Spoon, where culinary passion meets sustainable practices.";
const description = "We believe in creating delicious, wholesome meals using only the freshest, locally-sourced ingredients. Our commitment extends beyond the plate, embracing eco-friendly practices.";
const buttonText = "Learn More";

import Image1 from "@/assets/images/AboutRootsImage1.png";
import Image2 from "@/assets/images/AboutRootsImage2.png";    
import Background from "@/assets/images/AboutRootsBackground.png";
</script>

<template>
  <section class="about-roots">

   
    <div class="images-container">
      <img class="bg-img" :src="Background" alt="Background" />
      <img class="image1" :src="Image1" alt="Top Left" />
      <img class="image2" :src="Image2" alt="Bottom Right" />
    </div>

    <div class="text-container">
      <h6 class="subtitle">{{ subtitle }}</h6>
      <h1 class="title">{{ title }}</h1>
      <h6 class="heading">{{ heading }}</h6>
      <p class="description">{{ description }}</p>
      <button class="learn-btn">{{ buttonText }}</button>
    </div>

  </section>
</template>

<style scoped>
.about-roots {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  padding: 100px 40px;
  color: white;
}

.images-container {
  flex: 1;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.bg-img {
  position: absolute;
  width: 450px;
  z-index: 1;
}

.image1 {
  position: absolute;
  bottom: -25px;
  left: 0px;
  width: 250px;
  z-index: 2;
  border-radius: 12px;
}

.image2 {
  position: absolute;
  top: -20px;
  right: 125px;
  width: 350px;
  z-index: 2;
  border-radius: 12px;
}

.text-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-top: 150px;
  gap: 1.2rem;
  max-width: 400px;
}

.subtitle {
  font-size: 1.2rem;
  font-weight: 100;
  opacity: 0.8;
  color: #cba97c;
}

.title {
  font-size: 2.4rem;
  font-weight: 700;
}

.heading {
  font-size: 1rem;
  font-weight: 400;
  opacity: 0.9;
}

.description {
  font-size: 1rem;
  line-height: 1.6;
  opacity: 0.6;
}

.learn-btn {
  padding: 12px 24px;
  background: #cba97c;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  color: white;
  width: fit-content;
  transition: 0.2s;
}

.learn-btn:hover {
  background: #000000;
}
</style>
