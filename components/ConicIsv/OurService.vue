<template>
  <section id="software-features" class="overview-block-ptb grey-bg main-service-box">
    <div class="container">
      <div class="row">
        <div class="col-sm-12">
          <div class="heading-title">
            <h3 class="title iq-tw-7">
              {{ $t('OurService.Title') }}
            </h3>
            <p>{{ $t('OurService.Desc') }}</p>
          </div>
        </div>
      </div>
      <div class="row align-items-center">
        <div class="col-lg-7 col-md-12 iq-mb-30">
          <img :src="require('../../assets/images/drive/iPad-Mockup.png')" class="img-fluid conic-service-img" alt="Conic ISV POS system">
        </div>
        <div class="col-lg-5 col-md-12">
          <div class="media service-box conic-service-item">
            <div class="conic-service-icon">
              <i aria-hidden="true" class="ion-ios-world-outline" />
            </div>
            <div class="media-body">
              <h5 class="iq-tw-7 mt-0">{{ $t('OurService.S1Title') }}</h5>
              <p class="conic-service-desc">{{ $t('OurService.S1Text') }}</p>
              <ul class="conic-service-features">
                <li><span class="conic-check">✓</span> {{ $t('OurService.S1F1') }}</li>
                <li><span class="conic-check">✓</span> {{ $t('OurService.S1F2') }}</li>
                <li><span class="conic-check">✓</span> {{ $t('OurService.S1F3') }}</li>
              </ul>
            </div>
          </div>
          <div class="media service-box conic-service-item">
            <div class="conic-service-icon">
              <i aria-hidden="true" class="ion-ios-monitor-outline" />
            </div>
            <div class="media-body">
              <h5 class="iq-tw-7 mt-0">{{ $t('OurService.S2Title') }}</h5>
              <p class="conic-service-desc">{{ $t('OurService.S2Text') }}</p>
              <ul class="conic-service-features">
                <li><span class="conic-check">✓</span> {{ $t('OurService.S2F1') }}</li>
                <li><span class="conic-check">✓</span> {{ $t('OurService.S2F2') }}</li>
                <li><span class="conic-check">✓</span> {{ $t('OurService.S2F3') }}</li>
              </ul>
            </div>
          </div>
          <div class="media service-box conic-service-item">
            <div class="conic-service-icon">
              <i aria-hidden="true" class="ion-android-phone-portrait" />
            </div>
            <div class="media-body">
              <h5 class="iq-tw-7 mt-0">{{ $t('OurService.S3Title') }}</h5>
              <p class="conic-service-desc">{{ $t('OurService.S3Text') }}</p>
              <ul class="conic-service-features">
                <li><span class="conic-check">✓</span> {{ $t('OurService.S3F1') }}</li>
                <li><span class="conic-check">✓</span> {{ $t('OurService.S3F2') }}</li>
                <li><span class="conic-check">✓</span> {{ $t('OurService.S3F3') }}</li>
              </ul>
            </div>
          </div>
          <a href="/conic-isv/contact-us" class="button iq-mt-20">{{ $t('Overview.Btn') }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'OurService'
}
</script>

<style scoped>
.conic-service-img {
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
}
.conic-service-item {
  padding: 20px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}
.conic-service-item:last-of-type {
  border-bottom: none;
}
.conic-service-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #e8f8ff 0%, #cdf0ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
  flex-shrink: 0;
}
.conic-service-icon i {
  font-size: 1.4rem;
  color: var(--primary-theme-color);
}
.conic-service-desc {
  font-size: 0.9rem;
  margin-bottom: 8px;
  color: #6b7280;
}
.conic-service-features {
  list-style: none;
  padding: 0;
  margin: 0;
}
.conic-service-features li {
  font-size: 0.82rem;
  color: #6b7280;
  margin-bottom: 3px;
}
.conic-check {
  color: var(--primary-theme-color);
  font-weight: 700;
  margin-right: 5px;
}
</style>
