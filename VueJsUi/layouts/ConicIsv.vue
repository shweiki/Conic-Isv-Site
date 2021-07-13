<template>
  <div data-spy="scroll" data-offset="80">
    <Loader />
    <HeaderStyle1 :logo-img="logo" :nav-item-list="navItems" :styled-logo="styleLogo">
      
    </HeaderStyle1>
    <nuxt />
  </div>
</template>
<script>
import {menu} from '../config/constant.js'
import logoImg from '../assets/images/logo.png'
export default {
  name: 'ConicIsv',
  head () {
    return {
      bodyAttrs: {
        'data-spy': 'scroll',
        'data-offset': '80'
      }
    }
  },
  data () {
    return {
      styleLogo: false,
      logo: logoImg,
      navItems: [
        { href: '#contact', title: 'التواصل' },
        { href: '#great-screenshots', title: 'منتجاتنا' },
        { href: '#software-features', title: 'الخدمات' },
        { href: '#how-it-works', title: 'من نحن' },
        { href: '#iq-home',
          title: 'الصفحة الرئيسية',
          active: true,
          children: true,
          child: menu
        }
      ]
    }
  },
  mounted () {
  }
}
</script>
<style>
  @import url('../assets/css/color/style.css');
</style>
