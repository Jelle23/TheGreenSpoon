<script setup>
defineProps({
  item: {
    type: Object,
    required: true,
  }
});
</script>

<template>
  <div class="menuItem">
    <img :src="item.image" alt="" class="itemImage"/>

    <div class="itemText">
      <h3 class="itemTitle">{{ item.title }}</h3>
      <p class="itemDescription">{{ item.description }}</p>
    </div>

    <p class="itemPrice">{{ item.price }}</p>
  </div>
</template>

<style scoped>
.menuItem {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 10px 0;
}

.itemImage {
  width: 90px;
  height: 90px;
  margin: 3% 0 3% 5%;
  border-radius: 50%;
  object-fit: cover;
}

.itemText {
  flex: 1;
}

.itemTitle {
  font-weight: 600;
  color: #fff;
  font-size: 24px;
  margin: 10px 0;
}

.itemDescription {
  margin: 0;
  font-size: 16px;
  font-weight: 400;
  color: #fff;
}

.itemPrice {
  font-weight: 700;
  color: #fff;
  font-size: 40px;
  margin-right: 10%;
}
</style>
