<script setup>
    import { ref } from "vue";

    const title = "APPOINTMENT NOW";
    const subtitle = "Book your slot now and save your time";

    const formData = ref({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        seats: "",
        dateTime: "",
        message: "",
        privacyAccepted: false
    });

    const submitForm = () => {
    if (!formData.value.privacyAccepted) {
        alert("Please accept our privacy policy before submitting.");
        return;
    }
      console.log("Form submitted:", formData.value);

    // Reset form
    formData.value = {
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        seats: "",
        dateTime: "",
        message: "",
        privacyAccepted: false
    };

    alert("Your message has been sent!");  
    };
</script>

<template>
    <section>
        <div class="text-container">
            <h1 class="title">{{ title }}</h1>
            <h4 class="subtitle">{{ subtitle }}</h4>
        </div>
        <div class="contact-form">
                <form @submit.prevent="submitForm">
                <!-- First & Last Name -->
                <div class="form-row">
                    <div class="form-group">
                    <label for="firstName">First Name</label>
                    <input type="text" id="firstName" v-model="formData.firstName" placeholder="First Name" required />
                    </div>
                    <div class="form-group">
                    <label for="lastName">Last Name</label>
                    <input type="text" id="lastName" v-model="formData.lastName" placeholder="Last Name" required />
                    </div>
                </div>

                <!-- Phone & Email -->
                <div class="form-row">
                    <div class="form-group">
                    <label for="phone">Phone Number</label>
                    <input type="tel" id="phone" v-model="formData.phone" placeholder="Phone Number" required />
                    </div>
                    <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" v-model="formData.email" placeholder="Email" required />
                    </div>
                </div>

                <!-- Reserved Seats & Date/Time -->
                <div class="form-row">
                    <div class="form-group">
                    <label for="seats">Reserved Seats</label>
                    <input type="number" id="seats" v-model="formData.seats" placeholder="Reserved Seats" min="1" required />
                    </div>
                    <div class="form-group">
                    <label for="dateTime">Date & Time</label>
                    <input type="datetime-local" id="dateTime" v-model="formData.dateTime" required />
                    </div>
                </div>

                <!-- Message -->
                <div class="form-group full-width">
                    <label for="message">Message</label>
                    <textarea id="message" v-model="formData.message" placeholder="Message" rows="4"></textarea>
                </div>

                <!-- Privacy Policy -->
                <div class="form-group privacy">
                    <input type="checkbox" id="privacy" v-model="formData.privacyAccepted" />
                    <label for="privacy">You agree to our friendly privacy policy.</label>
                </div>

                <!-- Submit Button -->
                <div class="form-group full-width">
                    <button type="submit" class="btn-submit">Send Message</button>
                </div>

                </form>
        </div>
    </section>
</template>

<style scoped>
    section {
        display: flex;
        gap: 40px;             /* space between text and form */
        width: 100%;
        max-width: 1300px;
        margin: 0 auto;
        color: #fff;
    }

    .text-container {
        flex: 1;
        display: flex;
        flex-direction: column;
        margin: 0 5%;
        padding-top: 50px;
        gap: 1.2rem;
        max-width: 200px;
    }

    .title {
        margin: 0;
        font-size: 1.1rem;
        font-weight: 100;
    }

    .subtitle {
        font-size: 3.2rem;
        font-weight: 300;
        width: 350px;
    }

    .contact-form {
        flex: 3;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 40px;
        color: #fff;
    }

    .form-row {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
    flex-wrap: wrap;
    }

    .form-group {
    flex: 1;
    display: flex;
    flex-direction: column;
    }

    .full-width {
    flex: 1 1 100%;
    }

    label {
    margin-bottom: 5px;
    font-weight: 200;
    width: 300px;
    }

    input, textarea {
    padding: 10px 15px;
    width: 100%;
    border-radius: 10px;
    border: 1px solid #ffffff;
    background-color: #1b1b1b;
    color: #fff;
    font-size: 14px;
    }

    input:focus, textarea:focus {
    outline: none;
    border-color: #cba97c;
    }

    .privacy {
    display: flex;
    flex-direction: row;
    gap: 10px;
    margin: 30px 0;
    }

    #privacy {
        width: auto;
    }

    .btn-submit {
    background-color: #cba97c;
    color: #ffffff;
    padding: 12px 25px;
    border: none;
    border-radius: 12px;
    cursor: pointer;
    font-weight: 600;
    font-size: 16px;
    transition: 0.2s;
    }

    .btn-submit:hover {
    background-color: #fff;
    color: #cba97c;
    }
</style>