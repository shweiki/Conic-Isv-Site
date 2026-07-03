<template>
  <section class="overview-block-ptb conic-cta-section">
    <div class="conic-cta-bg" />
    <div class="container conic-cta-content">
      <div class="row justify-content-center">
        <div class="col-lg-8 col-md-10 text-center">
          <p class="conic-cta-eyebrow">{{ $t('Overview.Eyebrow') }}</p>
          <h2 class="iq-tw-7 iq-mb-20 iq-font-white">
            {{ $t('Overview.Title') }}
          </h2>
          <p class="iq-font-white iq-mb-40 conic-cta-desc">
            {{ $t('Overview.Desc') }}
          </p>
          <div class="conic-cta-buttons">
            <a href="/conic-isv/contact-us" class="button bt-white">{{ $t('Overview.Btn') }}</a>
            <a href="tel:+962779502553" class="conic-cta-call">
              <i class="ion-ios-telephone" /> {{ $t('Overview.Btn2') }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Overview'
}
</script>

<style scoped>
.conic-cta-section {
  position: relative;
  background: linear-gradient(135deg, #0d1b38 0%, #1a3c6e 50%, #0f5a9e 100%);
  overflow: hidden;
}
.conic-cta-bg {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(circle at 20% 50%, rgba(74, 196, 243, 0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(74, 196, 243, 0.10) 0%, transparent 40%);
  pointer-events: none;
}
.conic-cta-content {
  position: relative;
  z-index: 1;
}
.conic-cta-eyebrow {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #4ac4f3;
  margin-bottom: 16px;
}
.conic-cta-desc {
  font-size: 1.05rem;
  line-height: 1.7;
  opacity: 0.85;
}
.conic-cta-buttons {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
}
.conic-cta-call {
  color: rgba(255, 255, 255, 0.85);
  font-size: 1rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
}
.conic-cta-call:hover {
  color: #4ac4f3;
}
.conic-cta-call i {
  font-size: 1.2rem;
}
</style>
