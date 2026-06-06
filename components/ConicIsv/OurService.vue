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
      <div class="row">
        <div class="col-lg-7 col-md-12">
          <img :src="require('../../assets/images/drive/iPad-Mockup.png')" class="img-fluid" alt="Conic ISV POS system on iPad">
        </div>
        <div class="col-lg-5 col-md-12 left-img">
          <div class="media service-box">
            <i aria-hidden="true" class="ion-ios-world-outline" />
            <div class="media-body">
              <h5 class="iq-tw-7 mt-0">{{ $t('OurService.S1Title') }}</h5>
              {{ $t('OurService.S1Text') }}
            </div>
          </div>
          <div class="media service-box">
            <i aria-hidden="true" class="ion-ios-monitor-outline" />
            <div class="media-body">
              <h5 class="iq-tw-7 mt-0">{{ $t('OurService.S2Title') }}</h5>
              {{ $t('OurService.S2Text') }}
            </div>
          </div>
          <div class="media service-box">
            <i aria-hidden="true" class="ion-android-phone-portrait" />
            <div class="media-body">
              <h5 class="iq-tw-7 mt-0">{{ $t('OurService.S3Title') }}</h5>
              {{ $t('OurService.S3Text') }}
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
</style>
