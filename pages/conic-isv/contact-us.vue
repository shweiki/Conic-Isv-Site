<template>
  <div class="cu-page">

    <!-- Hero -->
    <section class="cu-hero">
      <div class="container text-center">
        <p class="cu-hero-eyebrow">{{ $t('Contact.Title') }}</p>
        <h1 class="cu-hero-title iq-tw-7 iq-font-white">{{ $t('Contact.Subtitle') }}</h1>
      </div>
    </section>

    <!-- Main content -->
    <section class="cu-main">
      <div class="container">
        <div class="row cu-main-row">

          <!-- Contact info -->
          <div class="col-lg-5 col-md-12 cu-info-col">
            <div class="cu-info-card">
              <i class="ion-ios-location-outline cu-info-icon" aria-hidden="true" />
              <div>
                <h6 class="cu-info-label">{{ $t('Contact.AddressLabel') }}</h6>
                <p class="cu-info-text">Jordan – Amman</p>
              </div>
            </div>
            <div class="cu-info-card">
              <i class="ion-ios-telephone-outline cu-info-icon" aria-hidden="true" />
              <div>
                <h6 class="cu-info-label">{{ $t('Contact.PhoneLabel') }}</h6>
                <p class="cu-info-text"><a href="tel:+962779502553">+962 77 950 2553</a></p>
                <p class="cu-info-sub">{{ $t('Contact.PhoneHours') }}</p>
              </div>
            </div>
            <div class="cu-info-card">
              <i class="ion-ios-email-outline cu-info-icon" aria-hidden="true" />
              <div>
                <h6 class="cu-info-label">{{ $t('Contact.EmailLabel') }}</h6>
                <p class="cu-info-text"><a href="mailto:hello@conic-isv.com">hello@conic-isv.com</a></p>
                <p class="cu-info-sub">{{ $t('Contact.EmailSupport') }}</p>
              </div>
            </div>
            <div class="cu-social">
              <a href="https://wa.me/962779502553" target="_blank" rel="noopener noreferrer" class="cu-social-btn" aria-label="WhatsApp">
                <i class="fab fa-whatsapp" />
              </a>
              <a href="https://linkedin.com/company/conic-isv" target="_blank" rel="noopener noreferrer" class="cu-social-btn" aria-label="LinkedIn">
                <i class="fab fa-linkedin-in" />
              </a>
              <a href="mailto:hello@conic-isv.com" class="cu-social-btn" aria-label="Email">
                <i class="ion-ios-email-outline" />
              </a>
            </div>
          </div>

          <!-- Form -->
          <div class="col-lg-7 col-md-12 cu-form-col">
            <div class="cu-form-card">
              <h4 class="cu-form-title iq-tw-7">{{ $t('Contact.FormTitle') }}</h4>

              <transition name="cu-fade">
                <div v-if="formSuccess" class="cu-alert cu-alert-success">
                  <i class="ion-ios-checkmark-circle" /> {{ $t('Contact.SuccessMsg') }}
                </div>
              </transition>
              <transition name="cu-fade">
                <div v-if="formError" class="cu-alert cu-alert-error">
                  <i class="ion-ios-close-circle" /> {{ formError }}
                </div>
              </transition>

              <form @submit.prevent="submitForm">
                <div class="cu-field-row">
                  <div class="cu-field">
                    <input
                      v-model="form.name"
                      type="text"
                      class="cu-input"
                      :placeholder="$t('Contact.NamePlaceholder')"
                      required
                    >
                  </div>
                  <div class="cu-field">
                    <input
                      v-model="form.email"
                      type="email"
                      class="cu-input"
                      :placeholder="$t('Contact.EmailPlaceholder')"
                      required
                    >
                  </div>
                </div>
                <div class="cu-field">
                  <input
                    v-model="form.phone"
                    type="tel"
                    class="cu-input"
                    :placeholder="$t('Contact.PhonePlaceholder')"
                  >
                </div>
                <div class="cu-field">
                  <textarea
                    v-model="form.message"
                    class="cu-input cu-textarea"
                    :placeholder="$t('Contact.MessagePlaceholder')"
                    rows="5"
                    required
                  />
                </div>
                <button type="submit" :disabled="loading" class="cu-submit">
                  <span v-if="!loading">{{ $t('Contact.SendBtn') }}</span>
                  <span v-else class="cu-loading">
                    <i class="ion-load-c" /> {{ $t('Contact.Sending') }}
                  </span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Map -->
    <div class="cu-map">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108768.00728085754!2d35.83074535!3d31.9515694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151b5fb85d7981af%3A0x631c30c0f8dc65e8!2sAmman%2C+Jordan!5e0!3m2!1sen!2sus!4v1497005461921"
        width="100%"
        height="320"
        frameborder="0"
        style="border: 0; display: block;"
        allowfullscreen
        loading="lazy"
        title="Conic ISV location – Amman, Jordan"
      />
    </div>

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
      form: { name: '', email: '', phone: '', message: '', subject: 'Website Inquiry' },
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
        this.formError = (res && res.errors)
          ? Object.values(res.errors).join(' ')
          : (res && res.message) || 'Something went wrong. Please try again.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
/* ── Page ── */
.cu-page {
  background: #f8fafc;
}

/* ── Hero ── */
.cu-hero {
  background: linear-gradient(135deg, #0d1b38 0%, #1a3c6e 55%, #0f5a9e 100%);
  padding: 96px 0 72px;
  position: relative;
  overflow: hidden;
}
.cu-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 15% 60%, rgba(74,196,243,.18) 0%, transparent 50%),
    radial-gradient(circle at 85% 25%, rgba(74,196,243,.12) 0%, transparent 40%);
  pointer-events: none;
}
.cu-hero-eyebrow {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #4ac4f3;
  margin-bottom: 16px;
}
.cu-hero-title {
  font-size: 2.4rem;
  line-height: 1.25;
  margin: 0;
}

/* ── Main section ── */
.cu-main {
  padding: 72px 0 56px;
}
.cu-main-row {
  align-items: flex-start;
  gap: 0;
}

/* ── Info column ── */
.cu-info-col {
  padding-right: 40px;
}
.cu-info-card {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  background: #fff;
  border-radius: 14px;
  padding: 24px 22px;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,.06);
  transition: box-shadow 0.2s;
}
.cu-info-card:hover {
  box-shadow: 0 6px 24px rgba(0,0,0,.10);
}
.cu-info-icon {
  font-size: 1.6rem;
  color: var(--primary-theme-color);
  margin-top: 2px;
  flex-shrink: 0;
}
.cu-info-label {
  font-weight: 700;
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #9ca3af;
  margin: 0 0 4px;
}
.cu-info-text {
  font-size: 0.95rem;
  color: #1f2937;
  margin: 0;
}
.cu-info-text a {
  color: #1f2937;
  text-decoration: none;
}
.cu-info-text a:hover {
  color: var(--primary-theme-color);
}
.cu-info-sub {
  font-size: 0.8rem;
  color: #9ca3af;
  margin: 3px 0 0;
}
.cu-social {
  display: flex;
  gap: 10px;
  margin-top: 8px;
  padding-left: 4px;
}
.cu-social-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: #fff;
  color: #6b7280;
  font-size: 1.1rem;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(0,0,0,.07);
  transition: background 0.2s, color 0.2s, transform 0.15s;
}
.cu-social-btn:hover {
  background: var(--primary-theme-color);
  color: #fff;
  transform: translateY(-2px);
}

/* ── Form card ── */
.cu-form-col {
  padding-left: 8px;
}
.cu-form-card {
  background: #fff;
  border-radius: 16px;
  padding: 40px 36px;
  box-shadow: 0 4px 28px rgba(0,0,0,.08);
}
.cu-form-title {
  margin-bottom: 28px;
  font-size: 1.35rem;
  color: #111827;
}

/* ── Alerts ── */
.cu-alert {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border-radius: 10px;
  font-size: 0.9rem;
  margin-bottom: 20px;
}
.cu-alert i { font-size: 1.2rem; }
.cu-alert-success { background: #ecfdf5; color: #065f46; }
.cu-alert-error   { background: #fef2f2; color: #991b1b; }
.cu-fade-enter-active, .cu-fade-leave-active { transition: opacity 0.3s; }
.cu-fade-enter, .cu-fade-leave-to { opacity: 0; }

/* ── Form fields ── */
.cu-field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 14px;
}
.cu-field {
  margin-bottom: 14px;
}
.cu-field:last-of-type { margin-bottom: 0; }
.cu-input {
  width: 100%;
  padding: 13px 16px;
  border: 1.5px solid #e5e7eb;
  border-radius: 10px;
  font-size: 0.92rem;
  color: #1f2937;
  background: #fafafa;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  font-family: inherit;
}
.cu-input::placeholder { color: #9ca3af; }
.cu-input:focus {
  border-color: var(--primary-theme-color);
  background: #fff;
  box-shadow: 0 0 0 3px rgba(74,196,243,.15);
}
.cu-textarea { resize: vertical; min-height: 130px; }

/* ── Submit button ── */
.cu-submit {
  width: 100%;
  margin-top: 20px;
  padding: 14px 24px;
  background: var(--primary-theme-color);
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  box-shadow: 0 4px 16px rgba(74,196,243,.35);
}
.cu-submit:hover:not(:disabled) {
  background: #2ab5e8;
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(74,196,243,.45);
}
.cu-submit:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  transform: none;
}
.cu-loading { display: flex; align-items: center; justify-content: center; gap: 8px; }
@keyframes spin { to { transform: rotate(360deg); } }
.cu-loading i { animation: spin 0.8s linear infinite; display: inline-block; }

/* ── Map ── */
.cu-map {
  line-height: 0;
  filter: grayscale(20%);
}

/* ── Responsive ── */
@media (max-width: 991px) {
  .cu-info-col { padding-right: 15px; margin-bottom: 32px; }
  .cu-form-col { padding-left: 15px; }
  .cu-form-card { padding: 28px 22px; }
}
@media (max-width: 576px) {
  .cu-hero-title { font-size: 1.8rem; }
  .cu-field-row { grid-template-columns: 1fr; }
  .cu-form-card { padding: 24px 16px; }
}
</style>
