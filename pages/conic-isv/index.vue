<template>
  <div>
    <Home />
    <Stats />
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
    <ScrollTop />
  </div>
</template>
<script>
import { sofbox } from "../../assets/app/app";

import Home from "../../components/ConicIsv/Home";
import Stats from "../../components/ConicIsv/Stats";
import About from "../../components/ConicIsv/About";
import FancyCards from "../../components/ConicIsv/FancyCards";
import OurService from "../../components/ConicIsv/OurService";
import ScreenShot from "../../components/ConicIsv/Screenshot";
import Clients from "../../components/ConicIsv/Clients";
import Overview from "../../components/ConicIsv/Overview";
import Footer from "../../components/ConicIsv/Footer";
import Blog from "../../components/ConicIsv/Blog";

export default {
  layout: "ConicIsv",
  head: {
    title: "Conic ISV | Enterprise Point of Sale Solutions",
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { hid: "description", name: "description", content: "Conic ISV delivers enterprise-grade Point of Sale solutions — customized POS systems for businesses in Jordan and the Middle East." },
      { hid: "og:title", property: "og:title", content: "Conic ISV | Enterprise Point of Sale Solutions" },
      { hid: "og:description", property: "og:description", content: "Conic ISV delivers enterprise-grade Point of Sale solutions — customized POS systems for businesses in Jordan and the Middle East." },
      { hid: "og:type", property: "og:type", content: "website" },
      { hid: "og:url", property: "og:url", content: "https://conic-isv.com/conic-isv" },
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
    ],
  },

  components: {
    Home,
    Stats,
    FancyCards,
    About,
    OurService,
    ScreenShot,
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

