<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-N5JVTJ5"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
<template>
  <div>
    <Home />
    <div class="main-content">
      <FancyCards />
      <About />
      <OurService />
      <ScreenShot />
      <Blog />
      <Clients />
      <Overview />
      <Footer />
    </div>
    <ColorCustomizer />
    <ScrollTop />
  </div>
</template>
<script>
import { sofbox } from "../../assets/app/app";

import Home from "../../components/ConicIsv/Home";
import About from "../../components/ConicIsv/About";
import FancyCards from "../../components/ConicIsv/FancyCards";
import OurService from "../../components/ConicIsv/OurService";
import ScreenShot from "../../components/ConicIsv/Screenshot";
import AboutApp from "../../components/ConicIsv/AboutApp";
import Clients from "../../components/ConicIsv/Clients";
import Overview from "../../components/ConicIsv/Overview";
import Footer from "../../components/ConicIsv/Footer";
import Blog from "../../components/ConicIsv/Blog";

export default {
  layout: "ConicIsv",
  head: {
    title: "Meta page 2",
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        hid: "conic isv home",
        name: "conic isv home page",
        content: "Conic pos software costumized point of sale systems",
      },
    ],
    link: [
      { rel: "icon", type: "image\u002Fx-icon", href: "\u002Ffavicon.ico" },
    ],
    scripts: [],
    style: [],
    script: [],
  },

  components: {
    Home,
    FancyCards,
    About,
    OurService,
    ScreenShot,
    AboutApp,
    Clients,
    Blog,
    Overview,
    Footer,
  },
  data() {
    return {};
  },
  mounted() {
    setTimeout(function () {
      sofbox.index();
      sofbox.initRevSliderConicISV();
    }, 1000);
  },
};
</script>
