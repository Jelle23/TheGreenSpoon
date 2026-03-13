<template>
  <div class="page-bg">
    <div class="home-container">
      <!-- Shared Navbar -->
      <Navbar />
      <!-- Page Content -->
      <main class="content">
        <HeroSection />
        <AboutRoots />
        <UniqueOfferings />
        <div class="MenuGallery">
          <MenuToday
            title="Discover Our"
            subtitle="Menu Today"
            :menuItemsLeft="[
              { title: 'Pasta', description: 'Cream, basil, garlic', price: '€12', image: MenuItemImage},
              { title: 'Burger', description: 'Cheddar, tomato, onion', price: '€10', image: MenuItemImage},
              { title: 'Salad', description: 'Feta, olives, cucumber', price: '€8', image: MenuItemImage}
            ]"
            :menuItemsRight="[
              { title: 'Soup', description: 'Tomato & basil', price: '€6', image: MenuItemImage},
              { title: 'Steak', description: 'Herbs & butter', price: '€18', image: MenuItemImage},
              { title: 'Fish', description: 'Lemon & dill', price: '€15', image: MenuItemImage}
            ]"
          />
          <OurGallery />
        </div>
        <OurFounder />
        <OurTeam />
        <div class="MenuGallery">
          <Testimonials />
        </div>
        <ContactSection />
      </main>
    </div>
    <Footer />
  </div>
</template>

<script setup>
// Shared Components
import Navbar from "@/components/layout/Navbar.vue";
import Footer from "@/components/layout/Footer.vue";
import ContactSection from "@/components/shared/ContactSection.vue";

// Home-specific Components
import HeroSection from "@/components/home/HeroSection.vue";
import AboutRoots from "@/components/home/AboutRoots.vue";
import UniqueOfferings from "@/components/home/UniqueOfferings.vue";
import MenuToday from "@/components/home/MenuToday.vue";
import OurGallery from "@/components/home/OurGallery.vue";
import OurFounder from "@/components/home/OurFounder.vue";
import OurTeam from "@/components/home/OurTeam.vue";
import Testimonials from "@/components/home/Testimonials.vue";

import MenuItemImage from "@/assets/images/MenuTodayItem.jpeg";
</script>

<style scoped>
/* Full background */
.page-bg {
  background: #2b2b2b;
  width: 100%;
  padding: 40px 0;
  display: flex;
  align-items: center; 
  flex-direction: column;
}

.home-container {
  background: #000;
  width: 100%;
  max-width: 1300px;
  border-radius: 50px;
  overflow: hidden; /* Allows rounded corners on inner content */
  box-shadow: 0 0 40px rgba(0, 0, 0, 0.5);
}

/* Inner content spacing */
.content {
  display: flex;
  flex-direction: column;
  gap: 4rem;
  padding: 40px;
}

.MenuGallery {
  background-color: #2b2b2b;
  border-radius: 50px;
}
</style>
