<script setup>
    import img1 from "@/assets/images/AboutFeaturesImage1.svg";
    import img2 from "@/assets/images/AboutFeaturesImage2.svg";
    import img3 from "@/assets/images/AboutFeaturesImage3.svg";
    import icon1 from "@/assets/images/AboutFeaturesIcon1.svg";
    import icon2 from "@/assets/images/AboutFeaturesIcon2.svg";
    import icon3 from "@/assets/images/AboutFeaturesIcon3.svg";


    const title = "FEATURES";
    const subtitle = "First-Class Dining Experience";

    const features = [
    {
        img: img1,
        icon: icon1,
        title: "Fresh Ingredients",
        description: "The copy warned the Little Blind Text, that where it came from it would have been rewritten a thousand times."
    },
    {
        img: img2,
        icon: icon2,
        title: "Fast Service",
        description: "Copy warned the Little Blind Text, that where it came from it would have been rewritten a thousand times."
    },
    {
        img: img3,
        icon: icon3,
        title: "Hand Made",
        description: "Warned the Little Blind Text, that where it came from it would have been rewritten a thousand times."
    }
];

</script>
<template>
    <div class="features-container">
        <div class="title-row">
            <hr class="line" />
            <h1 class="title">{{ title }}</h1>
        </div>
        <p class="subtitle">{{ subtitle }}</p>

        <div class="feature-grid">
            <div class="feature" v-for="(feature, index) in features" :key="index">
                <div class="img-wrapper">
                    <img :src="feature.img" class="img" alt="Feature Image" />
                    <div class="icon-circle">
                        <img :src="feature.icon" class="icon" alt="Icon" />
                    </div>
                </div>
                <h2 class="feature-title">{{ feature.title }}</h2>
                <p class="feature-description">{{ feature.description }}</p>
            </div>
        </div>
    </div>
</template>
<style scoped>
    .features-container {
        background-color: #2b2b2b;
        margin: 50px;
        padding: 50px;
        border-radius: 50px;
        color: white;
    }

    .title-row {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .line {
        width: 60px;
    }

    .title {
        margin: 0;
        font-size: 1.1rem;
        font-weight: 100;
    }

    .subtitle {
        font-size: 3.2rem;
        font-weight: 300;
        margin-top: 30px;
        width: 450px;
    }

    .feature-grid {
        display: flex;
        justify-content: space-between;
        gap: 2rem;
        flex-wrap: wrap; 
    }

    .feature {
        flex: 1 1 30%;
        display: flex;
        flex-direction: column;
    }

    .img-wrapper {
        position: relative;
        width: 100%;
        border-radius: 20px;
    }

    .img {
        width: 100%;
        display: block;
        border-radius: 20px;
        object-fit: cover;
    }

    .icon-circle {
        z-index: 5;
        position: absolute;
        bottom: -35px;
        right: 30px;
        width: 90px;
        height: 90px;
        background-color: #2b3a41; /* circle background color */
        border-radius: 50%;        /* makes it circular */
        display: flex;
        justify-content: center;
        align-items: center;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3); /* optional shadow */
    }

    .icon {
        width: 40px;   /* smaller than circle */
        height: 40px;
    }

    .feature-title {
        font-size: 1.2rem;
        font-weight: 600;
        margin: 30px 0;
    }

    .feature-description {
        font-size: 1rem;
        line-height: 1.8;
        opacity: 0.6;
    }
</style>