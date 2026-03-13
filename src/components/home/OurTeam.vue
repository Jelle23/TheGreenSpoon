<script setup>
    import img1 from "@/assets/images/OurTeamImage1.png";
    import img2 from "@/assets/images/OurTeamImage2.png";
    import img3 from "@/assets/images/OurTeamImage3.png";

    const title = "Meet Team";
    const subtitle = "Our Team";
</script>

<template>
  <div class="section">
        <div class="titles">
            <h1 class="title">{{ title }}</h1>
            <p class="subtitle">{{ subtitle }}</p>
        </div>
        <div class="gallery">
            <div class="member">
                <img :src="img1" class="img1" alt="Gallery Image 1" />
                <h1 class="name">John Doe</h1>
                <p class="role">Head Chef</p>
            </div>
            <div class="member">
                <img :src="img2" class="img2" alt="Gallery Image 2" />
                <h1 class="name">Mike Smith</h1>
                <p class="role">General Manager</p>
            </div>
            <div class="member">
                <img :src="img3" class="img3" alt="Gallery Image 3" />
                <h1 class="name">Anje Keizer</h1>
                <p class="role">Sous Chef</p>
            </div>
        </div>
  </div>
</template>
<style scoped>
    .titles {
        text-align: center;
    }
    .title {
    color: #cba97c;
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
        display: grid; 
        grid-template-columns: repeat(3, 1fr); 
        gap: 20px;    
    }

    .member img {
        width: 100%;
        height: 416px;
        border-radius: 30px;

    }

    .member h1 {
        color: #fff;
        font-size: 24px;
        margin-top: 20px;
        margin-bottom: 12px;
        font-weight: 700;
    }

    .member p {
        color: #fff;
        font-size: 16px;
        margin-top: 5px;
        opacity: 0.7;
    }
</style>