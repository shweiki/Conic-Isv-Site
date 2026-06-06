<template>
  <div data-spy="scroll" data-offset="80">
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-N5JVTJ5" height="0" width="0" style="display:none;visibility:hidden" /></noscript>
    <Loader />
    <HeaderStyle1 :logo-img="logo" :nav-item-list="navItems" :styled-logo="styleLogo">
      <a slot="navContent" class="button bt-black pull-right">
        <div>
          <nuxt-link
            v-for="locale in availableLocales"
            :key="locale.code"
            :to="switchLocalePath(locale.code)"
          >{{ locale.name }}</nuxt-link>
        </div>
      </a>
    </HeaderStyle1>
    <nuxt />
  </div>
</template>
<script>
import logoImg from '../assets/images/logo.png'
export default {
  name: 'ConicIsv',
  data () {
    return {
      styleLogo: false,
      logo: logoImg
    }
  },
  computed: {
    availableLocales () {
      return this.$i18n.locales.filter(i => i.code !== this.$i18n.locale)
    },
    navItems () {
      if (this.$i18n.locale === 'ar') {
        return [
          { href: '#contact', title: 'Contact' },
          { href: '#great-screenshots', title: 'Products' },
          { href: '#software-features', title: 'Services' },
          { href: '#how-it-works', title: 'AboutUs' },
          { href: '#iq-home', title: 'Home', active: true }
        ]
      }
      return [
        { href: '#iq-home', title: 'Home', active: true },
        { href: '#how-it-works', title: 'AboutUs' },
        { href: '#software-features', title: 'Services' },
        { href: '#great-screenshots', title: 'Products' },
        { href: '#contact', title: 'Contact' }
      ]
    }
  },
  head () {
    return {
      htmlAttrs: {
        dir: this.$i18n.locale === 'ar' ? 'rtl' : 'ltr',
        lang: this.$i18n.locale
      },
      bodyAttrs: {
        'data-spy': 'scroll',
        'data-offset': '80'
      }
    }
  }
}
</script>
<style>
  @import url('../assets/css/color/style.css');
</style>
