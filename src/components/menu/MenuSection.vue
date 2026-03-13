<script setup>
import { ref, onMounted } from "vue";
import api from "@/services/api";

const menuItems = ref([]);

const fetchMenu = async () => {
  try {
    const response = await api.get("menu");
    menuItems.value = response.data;
  } catch (error) {
    console.error(error);
  }
};

onMounted(fetchMenu);
</script>

<template>
  <div class="menu-items">
    <div
      v-for="item in menuItems"
      :key="item.id"
      class="menu-card"
    >
      <img :src="item.image" class="menu-image" />

      <div class="menu-content">
        <h3 class="menu-title">{{ item.name }}</h3>
        <p class="menu-description">{{ item.description }}</p>
        <p class="menu-price">€{{ item.price }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>

.menu-items{
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin: 50px 150px;
  gap: 75px;
}

/* each item */
.menu-card{
  display: flex;
  align-items: center;
  gap: 20px;

  background: #2b2b2b;
  border-radius: 20px;
  padding: 20px;
}

/* image */
.menu-image{
  width: 90px;
  height: 90px;
  border-radius: 50%;
  object-fit: cover;
}

/* text container */
.menu-content{
  display: flex;
  flex-direction: column;
}

/* title */
.menu-title{
  color: white;
  font-size: 1.5rem;
  margin: 0;
}

/* description */
.menu-description{
  color: #cfcfcf;
  font-size: 1rem;
  margin: 15px 0;
  line-height: 1.2;
}

/* price */
.menu-price{
    color: #cba97c;
    font-size: 2rem;
    font-weight: bold;
    margin-top: 6px;
}

</style>