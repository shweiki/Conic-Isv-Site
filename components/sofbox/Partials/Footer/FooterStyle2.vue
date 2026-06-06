<template>
  <footer id="contact" class="iq-footerr iq-pt-40">
    <div class="container">
      <div class="row">
        <div class="col-lg-3 col-md-6 col-sm-6 iq-mtb-20">
          <div class="logo">
            <img :src="image" class="img-fluid logo_img" alt="#">
            <div class="iq-font-black  iq-mt-15">
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
            </div>
          </div>
        </div>
        <div class="col-lg-3 col-md-6 col-sm-6 iq-mtb-20">
          <div class="contact-bg">
            <h5 class="iq-tw-6 iq-font-black  iq-mb-10">
              Address
            </h5>
            <ul class="iq-contact">
              <li>
                <i class="ion-ios-location-outline" />
                <p>Jordan - Amman</p>
              </li>
              <li>
                <i class="ion-ios-telephone-outline" />
                <p>+962779502553</p>
              </li>
              <li>
                <i class="ion-ios-email-outline" />
                <p>hello@conic-isv.com</p>
              </li>
            </ul>
          </div>
        </div>
        <div class="col-lg-3 col-md-6 col-sm-6 iq-mtb-20">
          <h5 class="iq-tw-6 iq-font-black  iq-mb-10">
            Menu
          </h5>
          <div class="row">
            <div class="col-lg-6 col-md-6 col-sm-6">
              <ul class="menu">
                <li><a href="/conic-isv">Home</a></li>
                <li><a href="/conic-isv">About Us</a></li>
                <li><a href="/conic-isv">Our Team</a></li>
                <li><a href="/conic-isv">Portfolio</a></li>
              </ul>
            </div>
            <div class="col-lg-6 col-md-6 col-sm-6">
              <ul class="menu">
                <li><a href="/conic-isv">Faqs</a></li>
                <li><a href="/conic-isv">Blog</a></li>
                <li><a href="/conic-isv">Our Services</a></li>
                <li><a href="/sofbox-saas/contact-us">Contact Us</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div class="col-lg-3 col-md-6 col-sm-6 iq-mtb-20">
          <h5 class="iq-tw-6 iq-font-black  iq-mb-10">
            Help
          </h5>
          <ul class="office-day">
            <li>
              <a href="/conic-isv">Help Center</a>
            </li>
            <li>
              <a href="/conic-isv">Product</a>
            </li>
            <li>
              <a href="/conic-isv">Tool</a>
            </li>
          </ul>
        </div>
      </div>
      <hr>
      <div class="row iq-mt-20">
        <div class="col-auto mr-auto">
          <ul class="link">
            <li class="d-inline-block iq-mr-20">
              <a href="/conic-isv">Term and Condition</a>
            </li>
            <li class="d-inline-block">
              <a href="/conic-isv"> Privacy Policy</a>
            </li>
          </ul>
        </div>
        <div class="col-auto">
          <div class="iq-copyright ">
            @ 2021 <a href="index-11.html">Conic-isv</a> All Rights Reserved
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
<script>
export default {
  name: 'FooterStyle2',
  data () {
    return {
      image: require('../../../../assets/images/color-customizer/color-1.png')
    }
  }
}
</script>
