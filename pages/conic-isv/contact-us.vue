<template>
  <div>
    <!-- Banner -->
    <section class="iq-banner overview-block-pt iq-bg-over iq-over-blue-90" style="background: #121e2e; padding: 80px 0 50px;">
      <div class="container">
        <div class="text-center">
          <h2 class="iq-font-white iq-tw-7">{{ $t('Contact.Title') }}</h2>
          <p class="iq-font-white iq-mt-15">{{ $t('Contact.Subtitle') }}</p>
        </div>
      </div>
    </section>

    <!-- Map -->
    <div style="line-height: 0;">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108768.00728085754!2d35.83074535!3d31.9515694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151b5fb85d7981af%3A0x631c30c0f8dc65e8!2sAmman%2C+Jordan!5e0!3m2!1sen!2sus!4v1497005461921"
        width="100%"
        height="350"
        frameborder="0"
        style="border: 0; display: block;"
        allowfullscreen
      />
    </div>

    <!-- Form and Info -->
    <section class="overview-block-ptb">
      <div class="container">
        <div class="iq-get-in">
          <div class="row">
            <!-- Contact Form -->
            <div class="col-lg-6 col-md-12">
              <h4 class="iq-tw-7 iq-mb-20">{{ $t('Contact.FormTitle') }}</h4>
              <div v-if="formSuccess" class="alert alert-success iq-mt-10">
                {{ $t('Contact.SuccessMsg') }}
              </div>
              <div v-if="formError" class="alert alert-danger iq-mt-10">
                {{ formError }}
              </div>
              <form @submit.prevent="submitForm">
                <div class="contact-form">
                  <div class="section-field iq-mt-10">
                    <input
                      v-model="form.name"
                      type="text"
                      :placeholder="$t('Contact.NamePlaceholder')"
                      required
                    >
                  </div>
                  <div class="section-field iq-mt-10">
                    <input
                      v-model="form.email"
                      type="email"
                      :placeholder="$t('Contact.EmailPlaceholder')"
                      required
                    >
                  </div>
                  <div class="section-field iq-mt-10">
                    <input
                      v-model="form.phone"
                      type="text"
                      :placeholder="$t('Contact.PhonePlaceholder')"
                    >
                  </div>
                  <div class="section-field textarea iq-mt-10">
                    <textarea
                      v-model="form.message"
                      :placeholder="$t('Contact.MessagePlaceholder')"
                      rows="5"
                      required
                    />
                  </div>
                  <button type="submit" :disabled="loading" class="button iq-mt-20">
                    {{ loading ? $t('Contact.Sending') : $t('Contact.SendBtn') }}
                  </button>
                </div>
              </form>
            </div>

            <!-- Contact Info -->
            <div class="col-lg-6 col-md-12 iq-mt-30">
              <h4 class="iq-tw-7 iq-mb-20">{{ $t('Contact.InfoTitle') }}</h4>
              <div class="contact-info">
                <div class="media iq-mb-30">
                  <i class="ion-ios-location-outline iq-mr-15" aria-hidden="true" style="font-size: 28px; color: #4ac4f3;" />
                  <div class="media-body">
                    <h5 class="iq-tw-6">{{ $t('Contact.AddressLabel') }}</h5>
                    <p>Jordan - Amman</p>
                  </div>
                </div>
                <div class="media iq-mb-30">
                  <i class="ion-ios-telephone-outline iq-mr-15" aria-hidden="true" style="font-size: 28px; color: #4ac4f3;" />
                  <div class="media-body">
                    <h5 class="iq-tw-6">{{ $t('Contact.PhoneLabel') }}</h5>
                    <p>+962779502553</p>
                    <p class="text-muted small">{{ $t('Contact.PhoneHours') }}</p>
                  </div>
                </div>
                <div class="media iq-mb-30">
                  <i class="ion-ios-email-outline iq-mr-15" aria-hidden="true" style="font-size: 28px; color: #4ac4f3;" />
                  <div class="media-body">
                    <h5 class="iq-tw-6">{{ $t('Contact.EmailLabel') }}</h5>
                    <p>support@conic-isv.com</p>
                    <p class="text-muted small">{{ $t('Contact.EmailSupport') }}</p>
                  </div>
                </div>
                <div class="iq-mt-20">
                  <a href="https://wa.me/962779502553" target="_blank" rel="noopener noreferrer" class="iq-mr-15 iq-font-blue" style="font-size: 20px;" aria-label="WhatsApp"><i class="fab fa-whatsapp" /></a>
                  <a href="https://linkedin.com/company/conic-isv" target="_blank" rel="noopener noreferrer" class="iq-mr-15 iq-font-blue" style="font-size: 20px;" aria-label="LinkedIn"><i class="fab fa-linkedin" /></a>
                  <a href="mailto:support@conic-isv.com" class="iq-mr-15 iq-font-blue" style="font-size: 20px;" aria-label="Email"><i class="fas fa-envelope" /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script>
import { sofbox } from '../../assets/app/app'
import Footer from '../../components/ConicIsv/Footer'

export default {
  name: 'ContactUs',
  layout: 'ConicIsv',
  head () {
    return {
      title: 'Contact Us | Conic ISV',
      meta: [
        { hid: 'description', name: 'description', content: 'Get in touch with Conic ISV. Send us a message, call us, or visit us in Amman, Jordan.' },
        { hid: 'og:title', property: 'og:title', content: 'Contact Us | Conic ISV' },
        { hid: 'og:description', property: 'og:description', content: 'Get in touch with Conic ISV. Send us a message, call us, or visit us in Amman, Jordan.' },
        { hid: 'og:url', property: 'og:url', content: 'https://conic-isv.com/conic-isv/contact-us' }
      ]
    }
  },
  components: { Footer },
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
