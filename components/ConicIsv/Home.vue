<template>
  <ParallaxStyle1
    ids="iq-home"
    class-names="iq-banner overview-block-pt iq-bg-over iq-over-blue-90 iq-parallax"
    :bg-image="require('../../assets/images/bg/10.jpg')"
  >
    <div class="container-fluid">
      <div class="banner-text">
        <div class="row align-items-center">
          <div class="col-lg-6">
            <p class="conic-hero-eyebrow iq-font-white">Enterprise Software Solutions</p>
            <h1 class="iq-font-white iq-tw-7 conic-hero-title">
              {{ $t('Home.TitlePre') }}<br>
              <span class="conic-hero-accent">{{ $t('Home.TitleBold') }}</span><br>
              {{ $t('Home.TitlePost') }}
            </h1>
            <p class="iq-font-white iq-pt-15 iq-mb-40 conic-hero-desc">
              {{ $t('Home.Desc') }}
            </p>
            <div class="conic-hero-actions">
              <a href="/conic-isv/download" class="button iq-mt-5 conic-download-btn"><i class="ion-ios-cloud-download-outline" /> {{ $t('Home.DownloadBtn') }}</a>
              <a href="/conic-isv/contact-us" class="button bt-black iq-mt-5">{{ $t('Home.Btn') }}</a>
            </div>
          </div>
          <div class="col-lg-6">
            <img class="banner-img wow bounceInDown" data-wow-duration="2s" :src="require('../../assets/images/banner/17.png')" alt="Conic ISV enterprise software platform">
            <img class="banner-phone img-fluid center-block wow fadeInUp" :src="require('../../assets/images/product/mob.png')" alt="Conic ISV POS on mobile">
          </div>
        </div>
      </div>
    </div>
    <div class="banner-objects">
      <span class="banner-objects-01" data-bottom="transform:translatey(50px)" data-top="transform:translatey(-50px);">
        <img :src="require('../../assets/images/drive/03.png')" alt="drive02">
      </span>
      <span class="banner-objects-02 iq-fadebounce">
        <span class="iq-round" />
      </span>
      <span class="banner-objects-03 iq-fadebounce">
        <span class="iq-round" />
      </span>
    </div>
  </ParallaxStyle1>
</template>
<script>
export default {
  name: 'Home'
}
</script>
<style scoped>
.conic-hero-eyebrow {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  opacity: 0.75;
  margin-bottom: 16px;
}
.conic-hero-title {
  font-size: 3rem;
  line-height: 1.15;
  margin-bottom: 0;
}
.conic-hero-accent {
  color: #4ac4f3;
  font-weight: 800;
}
.conic-hero-desc {
  font-size: 1.05rem;
  line-height: 1.7;
  opacity: 0.9;
  max-width: 480px;
}
.conic-hero-actions {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}
.conic-hero-link {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;
}
.conic-hero-link:hover {
  color: #4ac4f3;
}
.conic-hero-link i {
  margin-left: 4px;
}
@media (max-width: 991px) {
  .conic-hero-title { font-size: 2.2rem; }
}
@media (max-width: 576px) {
  .conic-hero-title { font-size: 1.8rem; }
}
.conic-download-btn {
  background: #4ac4f3;
  color: #0d1b2a !important;
  font-weight: 700;
  border-color: transparent;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.conic-download-btn:hover {
  background: #72d4f8;
  color: #0d1b2a !important;
}
.conic-download-btn i {
  font-size: 1.1rem;
}
</style>
