<template>
  <div class="main-content">
    <Home />
    <HowItWork />
    <AboutUs />
    <AboutFeature />
    <WhyChooseUs />
    <Feature />
    <Team />
    <Testimonial />
    <Pricing />
    <Blogs />
    <Client />
    <Footer />
  </div>
</template>

<script>
import { Conic } from '../../assets/app/app'
import HowItWork from '../../components/Conic-sass/HowItWork'
import AboutUs from '~/components/Conic-sass/AboutUs'
import AboutFeature from '~/components/Conic-sass/AboutFeature'
import Footer from '~/components/Conic-sass/Footer'
import WhyChooseUs from '~/components/Conic-sass/WhyChooseUs'
import Feature from '~/components/Conic-sass/Feature'
import Team from '~/components/Conic-sass/Team'
import Testimonial from '~/components/Conic-sass/Testimonial'
import Pricing from '~/components/Conic-sass/Pricing'
import Blogs from '~/components/Conic-sass/Blogs'
import Client from '~/components/Conic-sass/Client'
import Home from '~/components/Conic-sass/Home'
export default {
  name: 'Index',
  layout: 'ConicSass',
  components: {
    Home,
    Client,
    Blogs,
    Pricing,
    Testimonial,
    Team,
    Feature,
    HowItWork,
    AboutUs,
    AboutFeature,
    Footer,
    WhyChooseUs
  },
  mounted () {
    Conic.index()
  }
}
</script>
