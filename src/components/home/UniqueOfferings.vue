<script setup>
import Image1 from "@/assets/images/KeyFeaturesImage1.jpeg";
import Image2 from "@/assets/images/KeyFeaturesImage2.png";
import Background from "@/assets/images/KeyFeaturesBackground.png";

import FreshProduceIcon from "@/assets/images/FreshProduceIcon.png";
import OrganicMealsIcon from "@/assets/images/OrganicMealsIcon.png";
import DietaryOptionsIcon from "@/assets/images/DietaryOptionsIcon.png";
import WarmServiceIcon from "@/assets/images/WarmServiceIcon.png";    

const subtitle = "Unique Offerings";
const title = "Key Features";

const offerings = [
  {
    name: "Fresh Produce",
    description: "Savor the taste of locally sourced, seasonal ingredients.",
    icon: FreshProduceIcon,
    position: "top-left",
  },
  {
    name: "Organic Meals",
    description: "Enjoy healthy, delicious meals made with organic ingredients.",
    icon: OrganicMealsIcon,
    position: "bottom-left",
  },
  {
    name: "Dietary Options",
    description: "We cater to various dietary needs and preferences.",
    icon: DietaryOptionsIcon,
    position: "top-right",
  },
  {
    name: "Warm Service",
    description: "Experience exceptional service in a cozy, inviting atmosphere.",
    icon: WarmServiceIcon,
    position: "bottom-right",
  },
];
</script>

<template>
  <section class="unique-offerings">

    <!-- Titles -->
    <div class="titles">
      <p class="subtitle">{{ subtitle }}</p>
      <h1 class="title">{{ title }}</h1>
    </div>

    <!-- Central Images -->
    <div class="images-container">
      <img class="bg-img" :src="Background" alt="Background" />
      <img class="center-img1" :src="Image1" alt="Center Image 1" />
      <img class="center-img2" :src="Image2" alt="Center Image 2" />

      <!-- Offerings positioned around images -->
      <div
        v-for="item in offerings"
        :key="item.name"
        :class="['offering', item.position]"
      >
        <img :src="item.icon" alt="icon" class="icon" />
        <h3>{{ item.name }}</h3>
        <p>{{ item.description }}</p>
      </div>
    </div>

  </section>
</template>

<style scoped>
.unique-offerings {
  position: relative;
  color: white;
  border-radius: 20px;
}

.titles {
  margin-bottom: 60px;
  text-align: center;
}

.subtitle {
  font-size: 1.2rem;
  opacity: 0.8;
}

.title {
  font-size: 2.4rem;
  font-weight: 700;
  margin-top: 0.5rem;
}

.images-container {
  position: relative;
  width: 100%;
  height: 500px;
  margin-top: 2rem;
}

.bg-img {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 30%;
  height: auto;
  border-radius: 20px;
  opacity: 0.7;
  z-index: 1;
}

.center-img1 {
  position: absolute;
  border-radius: 50px;
  top: 35%;
  left: 45%;
  transform: translate(-50%, -50%);
  width: 230px;
  z-index: 2;
}
.center-img2 {
  position: absolute;
  border-radius: 50px;
  top: 70%;
  left: 55%;
  transform: translate(-50%, -50%);
  width: 230px;
  z-index: 2;
}

.offering {
  position: absolute;
  max-width: 270px;
  text-align: left;
  z-index: 3;
}

.offering.top-left {
  top: 10%;
  left: 5%;
}

.offering.bottom-left {
  bottom: 10%;
  left: 5%;
}

.offering.top-right {
  top: 10%;
  right: 5%;
}

.offering.bottom-right {
  bottom: 10%;
  right: 5%;
}

.offering .icon {
  width: 40px;
  height: 40px;
  margin-bottom: 1rem;
}

.offering h3 {
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
}

.offering p {
  font-size: 1rem;
  line-height: 2;
  opacity: 0.4;
}
</style>
