<script setup>
    import img1 from "@/assets/images/OurFounderImage1.png";
    import img2 from "@/assets/images/OurFounderImage2.png";
    import img3 from "@/assets/images/OurFounderImage3.jpeg";

    const title = "Meet Jelle";
    const subtitle = "Our Founder";
</script>

<template>
  <div class="section">

    <div class="left">
      <div class="titles">
        <h1 class="title">{{ title }}</h1>
        <p class="subtitle">{{ subtitle }}</p>
      </div>

      <div class="textbox">
        <img :src="img1" class="img1" alt="Image 1" />
        <p class="text">
          The Green Spoon was born from a passion for healthy eating and a desire to support local farmers.
          We're committed to providing delicious, sustainable meals for our community.
        </p>
      </div>

      <img :src="img2" class="img2" alt="Image 2" />
    </div>

    <div class="right">
      <img :src="img3" class="img3" alt="Image 3" />
    </div>

  </div>
</template>

<style scoped>
    .titles {
        margin-left: 4%;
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
    .textbox {
        position: relative;
        display: flex;
        background-color: #272727;
        border: 2px solid #aaaaaa;
        width: 80%;
        font-size: 16px;
        padding: 50px;
        gap: 20px;
        align-items: center;
    }
    .text {
        color: #fff;
        line-height: 1.5;
    }

    .section {
        display: grid;
        grid-template-columns: 2fr 1fr; /* left wider than right */
        gap: 40px;
        padding: 0 4%;
    }

    .left {
    display: flex;
    flex-direction: column;
    }

    .right {
    display: flex;
    justify-content: flex-end;
    }

    .img1 {
        position: absolute;
        top: -24px;
        right: 50px;
        width: 48px;
        border-radius: 20px;
        object-fit: cover;
    }

    .img2 {
        width: 172px;
        margin-top: 30px;
        border-radius: 20px;
    }

    .img3 {
        width:  100%;
        object-fit: cover;
        border-radius: 20px;
    }

</style>