<template>
  <section class="pt-0">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6304.829986131271!2d-122.4746968033092!3d37.80374752160443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808586e6302615a1%3A0x86bd130251757c00!2sStorey+Ave%2C+San+Francisco%2C+CA+94129!5e0!3m2!1sen!2sus!4v1435826432051"
            width="600"
            height="530"
            frameborder="0"
            style="border:0"
            allowfullscreen
          ></iframe>
        </div>

        <div class="col-lg-6">
          <h4 class="mb-4">Get in Touch</h4>

          <!-- Success Banner -->
          <div v-if="submitStatus === 'success'" class="alert-banner success-banner">
            <span class="banner-icon">✓</span>
            <span>Your message has been sent! We will get back to you soon.</span>
          </div>

          <!-- Error Banner -->
          <div v-if="submitStatus === 'error'" class="alert-banner error-banner">
            <span class="banner-icon">✕</span>
            <span>{{ errorMessage || 'Something went wrong. Please try again.' }}</span>
          </div>

          <form @submit.prevent="submitForm" novalidate>
            <div class="row">

              <!-- Name -->
              <div class="col-lg-6">
                <div class="form-group-wrap">
                  <input
                    v-model="form.name"
                    type="text"
                    class="form-control"
                    :class="{ 'is-invalid': errors.name }"
                    placeholder="Your Name *"
                    :disabled="isSubmitting"
                    @blur="validateField('name')"
                    @input="clearError('name')"
                  />
                  <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
                </div>
              </div>

              <!-- Email -->
              <div class="col-lg-6">
                <div class="form-group-wrap">
                  <input
                    v-model="form.email"
                    type="email"
                    class="form-control"
                    :class="{ 'is-invalid': errors.email }"
                    placeholder="Your Email *"
                    :disabled="isSubmitting"
                    @blur="validateField('email')"
                    @input="clearError('email')"
                  />
                  <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
                </div>
              </div>

              <!-- Subject -->
              <div class="col-lg-12">
                <div class="form-group-wrap">
                  <input
                    v-model="form.subject"
                    type="text"
                    class="form-control"
                    :class="{ 'is-invalid': errors.subject }"
                    placeholder="Your Subject *"
                    :disabled="isSubmitting"
                    @blur="validateField('subject')"
                    @input="clearError('subject')"
                  />
                  <span v-if="errors.subject" class="field-error">{{ errors.subject }}</span>
                </div>
              </div>

              <!-- Message -->
              <div class="col-lg-12">
                <div class="form-group-wrap">
                  <textarea
                    v-model="form.message"
                    class="form-control"
                    :class="{ 'is-invalid': errors.message }"
                    rows="7"
                    placeholder="Your Message *"
                    :disabled="isSubmitting"
                    @blur="validateField('message')"
                    @input="clearError('message')"
                  ></textarea>
                  <span v-if="errors.message" class="field-error">{{ errors.message }}</span>
                </div>
              </div>

              <!-- Submit -->
              <div class="col-lg-12">
                <button
                  type="submit"
                  class="button"
                  :disabled="isSubmitting"
                  :class="{ 'btn-loading': isSubmitting }"
                >
                  <span v-if="!isSubmitting">Send Message</span>
                  <span v-else>Sending...</span>
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Getintouch',

  data() {
    return {
      form: {
        name: '',
        email: '',
        subject: '',
        message: ''
      },
      errors: {},
      isSubmitting: false,
      submitStatus: 'idle',
      errorMessage: ''
    }
  },

  methods: {
    validateField(field) {
      switch (field) {
        case 'name':
          if (!this.form.name.trim()) {
            this.$set(this.errors, 'name', 'Name is required')
          } else if (this.form.name.trim().length < 2) {
            this.$set(this.errors, 'name', 'Name must be at least 2 characters')
          }
          break
        case 'email':
          if (!this.form.email.trim()) {
            this.$set(this.errors, 'email', 'Email is required')
          } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email)) {
            this.$set(this.errors, 'email', 'Please enter a valid email address')
          }
          break
        case 'subject':
          if (!this.form.subject.trim()) {
            this.$set(this.errors, 'subject', 'Subject is required')
          }
          break
        case 'message':
          if (!this.form.message.trim()) {
            this.$set(this.errors, 'message', 'Message is required')
          } else if (this.form.message.trim().length < 10) {
            this.$set(this.errors, 'message', 'Message must be at least 10 characters')
          }
          break
      }
    },

    clearError(field) {
      if (this.errors[field]) {
        this.$delete(this.errors, field)
      }
    },

    validateForm() {
      this.errors = {}
      this.validateField('name')
      this.validateField('email')
      this.validateField('subject')
      this.validateField('message')
      return Object.keys(this.errors).length === 0
    },

    async submitForm() {
      this.submitStatus = 'idle'
      this.errorMessage = ''

      if (!this.validateForm()) return

      this.isSubmitting = true

      try {
        await this.$axios.post('/api/contact', {
          name: this.form.name,
          email: this.form.email,
          subject: this.form.subject,
          message: this.form.message
        })

        this.submitStatus = 'success'
        this.form = { name: '', email: '', subject: '', message: '' }
        this.errors = {}

        setTimeout(() => {
          this.submitStatus = 'idle'
        }, 5000)
      } catch (err) {
        this.submitStatus = 'error'

        if (err.response && err.response.data && err.response.data.errors) {
          const backendErrors = err.response.data.errors
          Object.keys(backendErrors).forEach((key) => {
            this.$set(this.errors, key, backendErrors[key])
          })
        }

        this.errorMessage =
          (err.response && err.response.data && err.response.data.message) ||
          'Something went wrong. Please try again.'

        setTimeout(() => {
          if (this.submitStatus === 'error') this.submitStatus = 'idle'
        }, 5000)
      } finally {
        this.isSubmitting = false
      }
    }
  }
}
</script>

<style scoped>
.form-group-wrap {
  margin-bottom: 16px;
}

.form-control.is-invalid {
  border-color: #dc3545;
  box-shadow: none;
}

.form-control:focus {
  border-color: #2a7de1;
  box-shadow: 0 0 0 3px rgba(42, 125, 225, 0.15);
  outline: none;
}

.form-control:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.field-error {
  display: block;
  margin-top: 4px;
  color: #dc3545;
  font-size: 0.85rem;
  font-weight: 500;
}

.alert-banner {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-radius: 6px;
  margin-bottom: 20px;
  font-weight: 500;
  font-size: 0.95rem;
}

.success-banner {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: #fff;
  border-left: 4px solid #065f46;
}

.error-banner {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: #fff;
  border-left: 4px solid #991b1b;
}

.banner-icon {
  font-size: 1.1rem;
  font-weight: bold;
  flex-shrink: 0;
}

.button:disabled,
.button.btn-loading {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
