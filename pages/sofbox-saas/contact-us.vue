<template>
  <div>
    <BlackBannerStyle1 title="Contact Us">
      <template v-slot:bannerLinks>
        <ol class="breadcrumb title">
          <li class="breadcrumb-item">
            <a href="/conic-isv" class="">Home</a>
          </li>
          <li class="breadcrumb-item active" aria-current="page">
            Contact
          </li>
        </ol>
      </template>
    </BlackBannerStyle1>
    <div class="main-content iq-contact">
      <!-- Contact Us -->
      <div class="iq-map">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108768.00728085754!2d35.83074535!3d31.9515694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151b5fb85d7981af%3A0x631c30c0f8dc65e8!2sAmman%2C+Jordan!5e0!3m2!1sen!2sus!4v1497005461921" />
      </div>
      <section class="iq-our-touch pt-0">
        <div class="container">
          <div class="iq-get-in ">
            <div class="row">
              <div class="col-lg-6 col-md-12 col-sm-12 iq-mtb-15">
                <h4 class="heading-left title text-white">
                  Get in Touch
                </h4>
                <div v-if="formSuccess" class="alert alert-success iq-mt-10">
                  Your message has been sent! We will get back to you soon.
                </div>
                <div v-if="formError" class="alert alert-danger iq-mt-10">
                  {{ formError }}
                </div>
                <form id="contact" @submit.prevent="submitForm">
                  <div class="contact-form">
                    <div class="section-field iq-mt-10">
                      <input
                        id="contact_name"
                        v-model="form.name"
                        class="require"
                        type="text"
                        placeholder="Name*"
                        name="name"
                        required
                      >
                    </div>
                    <div class="section-field iq-mt-10">
                      <input
                        id="contact_email"
                        v-model="form.email"
                        class="require"
                        type="email"
                        placeholder="Email*"
                        name="email"
                        required
                      >
                    </div>
                    <div class="section-field iq-mt-10">
                      <input
                        id="contact_phone"
                        v-model="form.phone"
                        type="text"
                        placeholder="Phone"
                        name="phone"
                      >
                    </div>
                    <div class="section-field textarea iq-mt-10">
                      <textarea
                        id="contact_message"
                        v-model="form.message"
                        class="input-message require"
                        placeholder="Message*"
                        rows="5"
                        name="message"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      :disabled="loading"
                      class="button pull-right iq-mt-20"
                    >
                      {{ loading ? 'Sending...' : 'Send Message' }}
                    </button>
                  </div>
                </form>
              </div>
              <div class="col-lg-6 col-md-12 col-sm-12 iq-mtb-15">
                <div class="contact-info  pt-0 ">
                  <h4 class="heading-left title text-white">
                    Contact Us
                  </h4>
                  <div class="iq-contact-box media mb-3">
                    <div class="iq-icon left">
                      <i aria-hidden="true" class="ion-ios-location-outline" />
                    </div>
                    <div class="contact-box right media-body">
                      <h5 class="iq-tw-6">
                        Address
                      </h5>
                      <p>Jordan - Amman</p>
                    </div>
                  </div>
                  <div class=".iq-contact-box right media mb-3 ">
                    <div class="iq-icon left">
                      <i aria-hidden="true" class="ion-ios-telephone-outline" />
                    </div>
                    <div class="contact-box right media-body">
                      <h5 class="iq-tw-6">
                        Phone
                      </h5>
                      <span class="lead iq-tw-5">+962779502553</span>
                      <p class="">
                        Mon-Fri 8:00am - 8:00pm
                      </p>
                    </div>
                  </div>
                  <div class=".iq-contact-box right media mb-3 ">
                    <div class="iq-icon left">
                      <i aria-hidden="true" class="ion-ios-email-outline" />
                    </div>
                    <div class="contact-box right media-body">
                      <h5 class="iq-tw-6">
                        Mail
                      </h5>
                      <span class="lead iq-tw-5">support@conic-isv.com</span>
                      <p class="">
                        24 X 7 online support
                      </p>
                    </div>
                  </div>
                  <ul class="social-links mt-5">
                    <li class="mr-5">
                      <a href="/conic-isv"><i class="fab fa-facebook-f" /></a>
                    </li>
                    <li class="mr-5">
                      <a href="/conic-isv"><i class="fab fa-twitter" /></a>
                    </li>
                    <li class="mr-5">
                      <a href="/conic-isv"><i class="fab fa-linkedin" /></a>
                    </li>
                    <li class="mr-5">
                      <a href="/conic-isv"><i class="fab fa-instagram" /></a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- Contact Us End -->
    </div>
    <Footer />
  </div>
</template>

<script>
import { sofbox } from '../../assets/app/app'
import Footer from '../../components/Sofbox-sass/Footer'

export default {
  name: 'ContactUs',
  layout: 'SofboxSass',
  components: {
    Footer
  },
  data () {
    return {
      form: {
        name: '',
        email: '',
        phone: '',
        message: '',
        subject: 'Website Inquiry'
      },
      loading: false,
      formSuccess: false,
      formError: null
    }
  },
  mounted () {
    sofbox.index()
  },
  methods: {
    async submitForm () {
      this.loading = true
      this.formSuccess = false
      this.formError = null
      try {
        await this.$axios.post('/api/contact', this.form)
        this.formSuccess = true
        this.form = { name: '', email: '', phone: '', message: '', subject: 'Website Inquiry' }
      } catch (err) {
        const res = err.response && err.response.data
        if (res && res.errors) {
          this.formError = Object.values(res.errors).join(' ')
        } else {
          this.formError = (res && res.message) || 'Something went wrong. Please try again.'
        }
      } finally {
        this.loading = false
      }
    }
  }
}
</script>
