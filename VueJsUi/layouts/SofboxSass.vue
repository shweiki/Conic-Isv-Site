<template>
  <div>
    <Loader />
    <HeaderStyle3 :logo-img="logo" :nav-item-list="navItems" :styled-logo="true" class-name="main-bg" />
    <nuxt />
    <ScrollTop />
  </div>
</template>
<script>
// import { menu } from '../config/constant.js'
import logoImg from '../assets/Conic-sass-black/images/logo.png'
import Loader from '~/components/Conic/Loader'
export default {
  name: 'ConicSass',
  components: { Loader },
  data () {
    return {
      styleLogo: false,
      logo: logoImg,
      navItems: [
        {
          href: '/Conic-saas',
          title: 'Home',
          redirect: true,
          _is_active: true
        },
        { href: '/Conic-saas#how-it-works', title: 'Service', redirect: true },
        { href: '/Conic-saas#about-us', title: 'About Us', redirect: true },
        { href: '/Conic-saas#feature', title: 'Feature', redirect: true },
        { href: '/Conic-saas#team', title: 'Team', redirect: true },
        { href: '/Conic-saas#testimonial', title: 'Testimonial', redirect: true },
        { href: '/Conic-saas#pricing', title: 'Pricing', redirect: true },
        {
          href: '#blog',
          title: 'Blog',
          _is_active: false,
          children: true,
          child: [
            { href: '/Conic-saas/blog-list', title: 'All Blog' },
            { href: '/Conic-saas/blog-detail', title: 'Blog Detail' },
            { href: '/Conic-saas/blog-detail-left-sidebar', title: 'Blog Details Left Sidebar' },
            { href: '/Conic-saas/blog-detail-right-sidebar', title: 'Blog Details Right Sidebar' },
            { href: '/Conic-saas/blog-list-left-sidebar', title: 'Blog Left Sidebar' },
            { href: '/Conic-saas/blog-list-right-sidebar', title: 'Blog Right Sidebar' }
          ]
        },
        {
          href: '#pages',
          title: 'Pages',
          _is_active: true,
          children: true,
          child: [
            { href: '/Conic-saas/404', title: '404 Error' },
            { href: '/Conic-saas/coming-soon', title: 'Coming Soon' },
            { href: '/Conic-saas/maintenance', title: 'Maintenance' }
          ]
        },

        { href: '/Conic-saas/contact-us', title: 'Contact Us', redirect: true }
      ]
    }
  },
  beforeMount () {
  },
  head () {
    return {
      bodyAttrs: {
        'data-spy': 'scroll',
        'data-offset': '80',
        class: 'main-bg'
      }
    }
  }
}
</script>
<style>
  @import url('../assets/Conic-sass-black/css/flaticon.css');
  @import url('../assets/Conic-sass-black/css/typography.css');
  @import url('../assets/Conic-sass-black/css/style.css');
  @import url('../assets/Conic-sass-black/revslider/css/settings.css');
  @import url('../assets/Conic-sass-black/css/responsive.css');
  .main-bg{
    background-size: cover !important;
  }
</style>
