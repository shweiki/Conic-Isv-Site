<template>
  <div>
    <Home />
    <div class="main-content">
      <FancyCards />
      <About />
      <OurService />
      <ScreenShot />
      <AboutApp />
      <Clients />
      <Overview />
      <Footer />
    </div>
    <ColorCustomizer />
    <ScrollTop />
  </div>
</template>
<script>
import Home from '../../components/LandingPage2/Home'
import About from '../../components/LandingPage2/About'
import FancyCards from '../../components/LandingPage2/FancyCards'
import OurService from '../../components/LandingPage2/OurService'
import ScreenShot from '../../components/LandingPage2/Screenshot'
import AboutApp from '../../components/LandingPage2/AboutApp'
import Clients from '../../components/LandingPage2/Clients'
import Overview from '../../components/LandingPage2/Overview'
import Footer from '../../components/LandingPage2/Footer'
import { sofbox } from '../../assets/app/app'

export default {
  layout: 'LandingPage2',
  name: 'Index',
  head: {"title":"Meta page 2","meta":[{"charset":"utf-8"},{"name":"viewport","content":"width=device-width, initial-scale=1"},{"hid":"description","name":"description","content":"Conic Vue Landing page testing meta 2"}],"link":[{"rel":"icon","type":"image\u002Fx-icon","href":"\u002Ffavicon.ico"}],"scripts":[],"style":[],"script":[]},

  components: {

    Home, FancyCards, About, OurService, ScreenShot, AboutApp, Clients, Overview, Footer
  },
  data () {
    return {

    }
  },
  mounted () {
    sofbox.index()
  }
}
</script>
