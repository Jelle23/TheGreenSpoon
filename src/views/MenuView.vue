<script setup>
import Navbar from "@/components/layout/Navbar.vue";
import AboutHero from "@/components/about/AboutHero.vue";
import Features from "@/components/about/Features.vue";
import ContactSection from "@/components/shared/ContactSection.vue";
import Footer from "@/components/layout/Footer.vue";
import MenuSection from "@/components/menu/MenuSection.vue";


</script>

<template>
    <div class="page-bg">
        <div class="home-container">
            <Navbar />
            <MenuSection/>
            <ContactSection />
        </div>
    </div>
    <Footer />
</template>

<style scoped>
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
</style>