<script setup>
import MenuItem from "@/components/menu/MenuItem.vue";
defineProps({
  title: String,
  subtitle: String,

  menuItemsLeft: Array,  
  menuItemsRight: Array,  
});
</script>

<template>
  <div class="titles">
    <h1 class="title">{{ title }}</h1>
    <p class="subtitle">{{ subtitle }}</p>
  </div>

  <div class="MenuToday">
    <!-- LEFT SIDE -->
    <div class="leftMenu">
      <MenuItem
        v-for="(item, index) in menuItemsLeft"
        :key="'left-' + index"
        :item="item"
      />
    </div>

    <!-- RIGHT SIDE -->
    <div class="rightMenu">
      <MenuItem
        v-for="(item, index) in menuItemsRight"
        :key="'right-' + index"
        :item="item"
      />
    </div>
  </div>
</template>
<style scoped>
.MenuToday {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  padding: 0 40px 100px 40px;
}
.title {
  color: #fff;
  font-size: 18px;
  font-weight: 400;
  margin-top: 10%;
  text-align: center;
}
.subtitle {
  color: #fff;
  font-size: 56px;
  margin: 2% 0 4% 0;
  text-align: center;
}
.leftMenu, .rightMenu {
  flex: 1;
  background-color: #111111;
  border-radius: 50px;
}
</style>