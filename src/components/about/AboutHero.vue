<script setup>
    import img1 from "@/assets/images/AboutHeroImage1.jpeg";
    import img2 from "@/assets/images/AboutHeroImage2.jpeg";
    import img3 from "@/assets/images/AboutRootsBackground.png";


    const title = "Delightful Experience";
    const subtitle = "The sky was cloudless and of a deep dark blue spectacle before us was indeed sublime.";
    const description = "The sky was cloudless and of a deep dark blue spectacle before us was indeed sublime sky was cloudless and of a deep dark blue spectacle before us was indeed sublime. The sky was cloudless and of a deep dark blue spectacle before us was indeed sublime sky was cloudless and of a deep dark blue spectacle before us was indeed sublime. The sky was cloudless and of a deep dark blue spectacle before us was indeed sublime sky was cloudless and of a deep dark blue spectacle before us was indeed sublime.";
</script>

<template>
    <section>
        <div class="text-container">
            <h1 class="title">{{ title }}</h1>
            <h4 class="subtitle">{{ subtitle }}</h4>
            <p class="description">{{ description }}</p>
        </div>
        <div class="images-container">
            <img :src="img3" class="bg-img" alt="Info 3" />
            <img :src="img1" class="image1" alt="Info 1" />
            <img :src="img2" class="image2" alt="Info 2" />
        </div>
    </section>
</template>

<style scoped>
    section {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 3rem;
        padding: 100px 40px;
        color: white;
    }

    .text-container {
        flex: 1;
        display: flex;
        flex-direction: column;
        margin: 0 5%;
        padding-top: 50px;
        gap: 1.2rem;
        max-width: 400px;
    }

    .title {
        font-size: 3.5rem;
        font-weight: 500;
        line-height: 1.3;
    }

    .subtitle {
        font-size: 1.1rem;
        font-weight: 200;
        line-height: 1.6;
    }

    .description {
        font-size: 0.8rem;
        line-height: 1.8;
        opacity: 0.8;
    }

    .images-container {
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .bg-img {
        position: absolute;
        width: 500px;
        right: 300px;
        z-index: 1;
    }

    .image1 {
        position: absolute;
        width: 270px;
        height: 270px;
        top: 225px;
        right: 575px;
        z-index: 2;
        border-radius: 12px;
    }

    .image2 {
        position: absolute;
        width: 370px;
        height: 355px;
        bottom: 20px;
        right: 250px;
        z-index: 2;
        border-radius: 12px;
    }
</style>