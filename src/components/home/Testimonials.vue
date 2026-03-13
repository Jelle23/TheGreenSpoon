<script setup>
    import img1 from "@/assets/images/Testimonial1.jpeg";
    import img2 from "@/assets/images/Testimonial2.jpeg";

    const title = "Testimonials";
    const subtitle = "Our Clients Say";
</script>

<template>
  <div class="section">
    <div class="titles">
        <h1 class="title">{{ title }}</h1>
        <p class="subtitle">{{ subtitle }}</p>
    </div>
      <div class="testimonials">
        <div class="client1">
            <p class="text">
                The Green Spoon is my go-to spot for healthy and delicious meals. The ingredients are always fresh, and the staff is incredibly friendly. I highly recommend the quinoa bowl!
            </p>
            <div class="client-info">
                <img :src="img1" class="img1" alt="Client1" />
                <div class="client-details">
                    <h1 class="client-name">Jane Smith</h1>
                </div>
            </div>
        </div>
        <div class="client2">
            <p class="text">
                I love the commitment to sustainability at The Green Spoon. Knowing that my meal is made with locally-sourced ingredients makes it even more enjoyable. The lentil stew is a must-try! 
            </p>
            <div class="client-info">
                <img :src="img2" class="img2" alt="Client2" />
                <div class="client-details">
                    <h1 class="client-name">David Lee</h1>
                </div>
            </div>
        </div>
      </div>
  </div>
</template>
<style scoped>
    .titles {
        text-align: center;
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

    .testimonials {
    display: flex;
    gap: 40px;
    justify-content: center;
    padding-bottom: 100px;
    }

    .client1, .client2 {
    background-color: #000000;
    border: 2px solid #cba97c;
    border-radius: 50px;
    padding: 40px;
    width: 500px;
    display: flex;
    flex-direction: column;
    gap: 30px;
    }

    .client-info {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    }

    .img1, .img2 {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    object-fit: cover;
    }

    .client-name {
    font-size: 18px;
    color: #fff;
    margin: 0;
    }

    .text {
        color: #ddd;
        font-size: 18px;
        text-align: center;
    }
</style>