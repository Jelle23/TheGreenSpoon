<script setup>
    import img1 from "@/assets/images/OurGalleryImage1.jpeg";
    import img2 from "@/assets/images/OurGalleryImage2.jpeg";
    import img3 from "@/assets/images/OurGalleryImage3.jpeg";
    import img4 from "@/assets/images/OurGalleryImage4.jpeg";
    import img5 from "@/assets/images/OurGalleryImage5.jpeg";
    import img6 from "@/assets/images/OurGalleryImage6.jpeg";

    const title = "Our Food";
    const subtitle = "Our Gallery";
</script>

<template>
  <div class="titles">
    <h1 class="title">{{ title }}</h1>
    <p class="subtitle">{{ subtitle }}</p>
  </div>

  <div class="gallery">
    <img :src="img1" class="img1" alt="Gallery Image 1" />
    <img :src="img2" class="img2" alt="Gallery Image 2" />
    <img :src="img3" class="img3" alt="Gallery Image 3" />
    <img :src="img4" class="img4" alt="Gallery Image 4" />
    <img :src="img5" class="img5" alt="Gallery Image 5" />
    <img :src="img6" class="img6" alt="Gallery Image 6" />
  </div>
</template>

<style scoped>
    .titles {
        margin-left: 4%;
    }
    .title {
    color: #fff;
    font-size: 18px;
    font-weight: 400;
    margin-top: 10%;
    }

    .subtitle {
    color: #fff;
    font-size: 56px;
    margin: 2% 0 4% 0;
    }

    .gallery {
    column-count: 3;
    column-gap: 20px;
    padding: 0 4% 100px 4%;
    }

    .gallery img {
    width: 100%;
    margin-bottom: 20px; 
    border-radius: 20px;
    object-fit: cover;
    display: block;
    }

    .img1, .img4 {
        height: 336px;  
    }
    .img2, .img3 {
        height: 496px;
    }
    .img5, .img6 {
        height: 416px;
    }
</style>