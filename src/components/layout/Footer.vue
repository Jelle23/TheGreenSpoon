<script setup>
    import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

    const title = "Meet Team";
    const subtitle = "Our Team";
</script>
<template>
    <div class="section">
        <div class="footerContent">

        <!-- Top 4 Columns -->
        <div class="footer-grid">

            <!-- Column 1 -->
            <div class="footer-col">
            <h2 class="brand-name">The Green Spoon</h2>
            </div>

            <!-- Column 2 -->
            <div class="footer-col">
            <h3 class="footer-title">Menu</h3>
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Menu</li>
                <li>Contact</li>
            </ul>
            </div>

            <!-- Column 3 -->
            <div class="footer-col">
            <h3 class="footer-title">Service</h3>
            <ul>
                <li>Service 1</li>
                <li>Service 2</li>
                <li>Service 3</li>
                <li>Service 4</li>
            </ul>
            </div>

            <!-- Column 4 -->
            <div class="footer-col">
            <div class="socials">
                <FontAwesomeIcon class="social-icon" :icon="['fab', 'facebook-f']" />
                <FontAwesomeIcon class="social-icon" :icon="['fab', 'instagram']" />
                <FontAwesomeIcon class="social-icon" :icon="['fab', 'twitter']" />
            </div>
            </div>

        </div>

        <hr />

        <!-- Bottom Row -->
        <div class="footer-bottom">
            <p>© 2026 Green Spoon. All rights reserved.</p>
            <div class="legal-links">
            <span>Terms of Use</span>
            <span>Privacy Policy</span>
            </div>
        </div>

        </div>
    </div>
</template>
<style scoped>
    .section {
        background-color: #2b2b2b;
        width: 100%;
    }
    .footerContent {
        display: flex;
        flex-direction: column;
        color: #fff;
        padding: 20px 0;
        max-width: 1300px;   
        margin: 0 auto;      
    }

    .footer-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 40px;
        text-align: left;
        padding: 60px 40px;
    }

    .footer-col h3, .footer-col h2 {
        margin-bottom: 20px;
    }

    .footer-title {
        font-size: 18px;
        font-weight: 500;
    }

    .brand-name {
        font-size: 24px;
        font-weight: 600;
    }

    .footer-col ul {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .footer-col li {
        margin-bottom: 10px;
        color: #ccc;
        cursor: pointer;
        transition: 0.3s;
    }

    .footer-col li:hover {
        color: #cba97c;
    }

    .socials {
        display: flex;
        gap: 15px;
    }

    .social-icon {
        color: #cba97c;
        padding: 10px 14px;
        border-radius: 50px;
        cursor: pointer;
        transition: 0.3s;
    }

    .social-icon:hover {
        background: #cba97c;
        color: #000;
    }

    hr {
        border: none;
        border-top: 1px solid #444;
        margin: 0 40px;
    }

    .footer-bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 40px 0 40px;
        font-size: 14px;
        color: #aaa;
    }

    .legal-links {
        display: flex;
        gap: 20px;
    }

    .legal-links span {
        cursor: pointer;
    }

    .legal-links span:hover {
        color: #fff;
    }
</style>
