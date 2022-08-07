<template>
  <div data-spy="scroll" data-offset="80">
    <Loader />

    <HeaderStyle1 :logo-img="logo" :nav-item-list="navItems"  :styled-logo="styleLogo">
 <a slot="navContent" class="button bt-black pull-right"><div ><nuxt-link 
  v-for="locale in availableLocales"
  :key="locale.code"
  :to="switchLocalePath(locale.code)">{{ locale.name }}</nuxt-link></div></a>
    </HeaderStyle1>
             
    <nuxt />
  </div>
</template>
<script>
import {menu} from '../config/constant.js'
import logoImg from '../assets/images/logo.png'
export default {
  name: 'ConicIsv',
   computed: {
  availableLocales () {
    return this.$i18n.locales.filter(i => i.code !== this.$i18n.locale)
  }
},
  head () {
    return {
      bodyAttrs: {
        'data-spy': 'scroll',
        'data-offset': '80'
      }
    }
  },
  data () {
    if (this.$i18n.locale == 'ar') {   return {
      styleLogo: false,
      logo: logoImg,
      navItems: [
        { href: '#contact', title: 'Contact'},
        { href: '#great-screenshots', title: 'Products' },
        { href: '#software-features', title: 'Services' },
        { href: '#how-it-works', title:'AboutUs' },
        { href: '#iq-home',
          title: 'Home',
          active: true,
          children: true,
          child: menu
        }
      ]
    }}
    else{
      return {
      styleLogo: false,
      logo: logoImg,
      navItems: [
        
        { href: '#iq-home', title: 'Home',
          active: true,
          children: true,
          child: menu
        },
        { href: '#how-it-works', title: 'AboutUs' },
        { href: '#software-features', title: 'Services' },
        { href: '#great-screenshots', title: 'Products' },
        { href: '#contact', title: 'Contact'},
      ],
      // availableLocales: [this.$i18n.locales.filter(i => i.code !== this.$i18n.locale)]
      
    }
    }
    
  },
  mounted () {
  }
}
</script>
<style>
  @import url('../assets/css/color/style.css');
</style>
