<template>
  <section id="software-features" class="overview-block-ptb grey-bg main-service-box">
    <div class="container">
      <div class="row">
        <div class="col-sm-12">
          <div class="heading-title">
            <h3 class="title iq-tw-7">
              Sofbox Specialities
            </h3>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-lg-7 col-md-12">
          <img :src="require('../../assets/images/drive/iPad-Mockup.png')" class="img-fluid" alt="#">
        </div>
        <div class="col-lg-5 col-md-12 left-img">
          <div class="media service-box">
            <i aria-hidden="true" class="ion-ios-world-outline" />
            <div class="media-body">
              <h5 class="iq-tw-7 mt-0">
                Web Development
              </h5>
              Sofbox’s beautiful and super clean looks will make your website look beautiful and elegant.
            </div>
          </div>
          <div class="media service-box">
            <i aria-hidden="true" class="ion-ios-monitor-outline" />
            <div class="media-body">
              <h5 class="iq-tw-7 mt-0">
                Software Development
              </h5>
              Source code is written clean which can be understood.
            </div>
          </div>
          <div class="media service-box">
            <i aria-hidden="true" class="ion-android-phone-portrait" style="margin-right: 25px;
    margin-left: 13px;"/>
            <div class="media-body">
              <h5 class="iq-tw-7 mt-0">
                Mobile Development
              </h5>
              Allows easily to customize as per your business needs.
            </div>
          </div>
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
