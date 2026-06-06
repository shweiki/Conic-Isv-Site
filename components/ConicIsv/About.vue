<template>
  <div>
    <AnimateSection ids="how-it-works" class-name="overview-block-ptb how-works" :animation="true">
      <div slot="sectionImage">
        <img class="iq-works-imgs" :src="require('../../assets/images/drive/iPad-Mockup1.png')" alt="drive01">
      </div>
      <div slot="sectionTitle">
        <div class="heading-title left text-left">
          <h3 class="iq-tw-7 iq-mb-25 title" style="color: #fefefe;">
            
            {{ $t('About.S1') }}
          </h3>
        </div>
      </div>
      <div slot="sectionBody">
        <p class=" iq-font-15 iq-mb-25">
         With Conic POS you can manage every aspect of your business, and drive business growth.
        </p>
        <a href="/sofbox-saas/contact-us" class="button ">Click Here</a>
      </div>
    </AnimateSection>
    <AnimateSection ids="how-works" class-name="overview-block-ptb how-works r-mt-40" reverse="true" :animation="true">
      <div slot="sectionImage">
        <img class="iq-works-imgs" :src="require('../../assets/images/drive/iPad-Mockup.png')" alt="drive01">
      </div>
      <div slot="sectionTitle">
        <div class="heading-title left text-left">
          <h3 class="iq-mb-25 iq-tw-7 title" style="color: #fefefe;">
            Customizable technology
          </h3>
        </div>
      </div>
      <div slot="sectionBody">
        <p class="">
          Conic builds smart, customized point of sale systems to make running your business easier
        </p>
        <a href="/sofbox-saas/contact-us" class="button  iq-mt-5 ">Download</a>
      </div>
    </AnimateSection>
  </div>
</template>
<script>
import AnimateSection from '../sofbox/Sections/AnimateSection'
export default {
  name: 'About',
  components: { AnimateSection }
}
</script>
