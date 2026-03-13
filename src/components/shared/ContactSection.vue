<script setup>
    import img1 from "@/assets/images/Testimonial1.jpeg";
    import img2 from "@/assets/images/ContactSectionImage1.png";
    import img3 from "@/assets/images/ContactSectionImage2.png";

    const title = "Get In Touch";
    const subtitle = "Contact Us";

    const infoTitleHours = "Opening Hours";
    const infoTextHours = "8:00 AM - 9:00 PM";

    const infoTitleLocation = "Location";
    const infoTextLocation = "123 Main Street, Anytown, USA";

    const contactBtnText = "Send Message";
    const subscribeBtnText = "Submit";

    const subscribeContactTitle = "Get in Touch";
    const subscribeContactSubtitle = "Contact Us";
    const subscribeTextPhone = "555-123-4567";
    const subscribeTextEmail = "info@thegreenspoon.com";

    const subscribeTitle = "GET LATEST NEWS";
    const subscribeSubtitle = "Subscribe";  

</script>
<template>
    <div class="section">
        <div class="left">
            <div class="map-container">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2436.1234567890123!2d4.123456!3d50.987654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c1234567890abc%3A0x1234567890abcdef!2sYour%20Place!5e0!3m2!1sen!2sbe!4v1699999999999!5m2!1sen!2sbe"
                    width="100%"
                    height="575"
                    style="border:0;"
                    allowfullscreen=""
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>
        <div class="right">
            <div class="titles">
                <h1 class="title">{{ title }}</h1>
                <p class="subtitle">{{ subtitle }}</p>
            </div>

            <div class="info-list">
                <div class="info-item">
                <img :src="img2" class="info-img" alt="Info 1" />
                <div>
                    <h1 class="info-title">{{ infoTitleHours }}</h1>
                    <p class="info-text">{{ infoTextHours }}</p>
                </div>
                </div>

                <div class="info-item">
                <img :src="img3" class="info-img" alt="Info 2" />
                <div>
                    <h1 class="info-title">{{ infoTitleLocation }}</h1>
                    <p class="info-text">{{ infoTextLocation }}</p>
                </div>
                </div>
            </div>
            <button class="btn">{{ contactBtnText }}</button>
        </div>
    </div>
    <div class="subscribe">
        <div class="subscribe-left">
            <h1 class="subscribe-title">{{ subscribeContactTitle }}</h1>
            <p class="subscribe-subtitle">{{ subscribeContactSubtitle }}</p>
            <p class="subscribe-text">{{ subscribeTextPhone }}</p>
            <p class="subscribe-text">{{ subscribeTextEmail }}</p>
        </div>

        <div class="subscribe-right">
            <h1 class="subscribe-title">{{ subscribeTitle }}</h1>
            <p class="subscribe-subtitle">{{ subscribeSubtitle }}</p>

            <div class="subscribe-form">
            <input type="email" placeholder="Your email" />
            <button class="subscribe-btn">{{ subscribeBtnText }}</button>
            </div>
        </div>
    </div>
</template>
<style scoped>
    .titles {
        display: flex;
        flex-direction: column;
    }
    .title {
    color: #cba97c;
    font-size: 18px;
    font-weight: 400;
    margin-top: 10%;
    margin-bottom: 12px;
    }

    .subtitle {
    color: #fff;
    font-size: 56px;
    margin-bottom: 20px;
    }
    
    .section {
        display: grid;
        grid-template-columns: 1fr 1fr; 
        gap: 60px;
        padding: 0 4%;
        margin-top: 50px;
    }

    .left {
    display: flex;
    justify-content: flex-start;
    }

    .map-container {
        width: 100%;
        margin-top: 100px;
        object-fit: cover;
        overflow: hidden;
        box-shadow: 0 0 20px rgba(0,0,0,0.3);
    }
    
    iframe {
        border: none;
    }

    .right {
    display: flex;
    flex-direction: column;
    margin-top: 150px;
    padding: 40px;
    gap: 40px;
    }

    .info-list {
        display: flex;
        flex-direction: column;
        gap: 35px;
    }

    .info-item {
        display: flex;
        align-items: center;
        gap: 20px;
    }

    .info-img {
        width: 50px;
        height: 50px;
        object-fit: cover;
    }

    .info-title {
        color: #fff;
        font-size: 18px;
        margin: 0;
    }

    .info-text {
        color: #fff;
        font-size: 16px;
        margin: 0;
    }

    .btn {
        width: fit-content;
        padding: 14px 28px;
        background-color: #cba97c;
        border: none;
        border-radius: 30px;
        color: #ffffff;
        font-weight: 600;
        cursor: pointer;
        transition: 0.3s ease;
    }

    .btn:hover {
        background-color: #b8956b;
    }

    .subscribe {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 60px;
        margin: 50px 30px 40px 30px;
        padding: 80px 4%;
        background-color: #2b2b2b;
        border-radius: 50px;
    }

    .subscribe-left, .subscribe-right {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .subscribe-title {
        color: #fff;
        font-size: 16px;
        margin-bottom: 10px;
        font-weight: 400;
    }

    .subscribe-subtitle {
        color: #ccc;
        font-size: 52px;
        font-weight: 500;
        margin: 0;
    }

    .subscribe-text {
        color: #ccc;
        font-size: 16px;
        margin: 5px 0;
    }

    .subscribe-form {
        display: flex;
        flex-direction: column;
        gap: 15px;
        margin-top: 20px;
    }

    .subscribe-form input {
        flex: 1;
        padding: 14px 20px;
        margin-top: -20px;
        width: 85%;
        border-radius: 30px;
        background-color: #000000;
        border: none;
        outline: none;
    }

    ::placeholder {
        color: #ffffff;
    }

    .subscribe-btn {
        padding: 14px 18px;
        background-color: #cba97c;
        color: #ffffff;
        border: none;
        border-radius: 30px;
        font-weight: 600;
        width: 140px;
        text-align: center;
        cursor: pointer;
        transition: 0.3s ease;
    }

    .subscribe-btn:hover {
        background-color: #b8956b;
    }
</style>