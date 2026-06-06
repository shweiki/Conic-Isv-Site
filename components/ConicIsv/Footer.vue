<template>
  <FooterMain footer-class="iq-footerr iq-pt-40 iq-pb-20">
    <div slot="footerContent">
      <div class="row">
        <div class="col-lg-2 col-md-4 col-sm-6 iq-mtb-20">
          <FooterLinks :content="footerPlatform" :title="$t('Footer.PlatformsTitle')" />
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6 iq-mtb-20">
          <FooterLinks :content="footerHome" :title="$t('Footer.MenuTitle')" />
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6 iq-mtb-20">
          <FooterLinks :content="footerCommunity" :title="$t('Footer.CommunityTitle')" />
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6 iq-mtb-20">
          <FooterLinks :content="footerCompany" :title="$t('Footer.CompanyTitle')" />
        </div>
        <div class="col-lg-3 col-md-6 col-sm-6 iq-mtb-20">
          <FooterAddress :address-content="footerText" address-color="black" address-class="iq-contact" :address-title="$t('Footer.AddressTitle')" />
        </div>
      </div>
      <hr>
      <div class="row iq-mt-20 align-items-center">
        <div class="col-auto mr-auto">
          <ul class="link">
            <li class="d-inline-block img-fluid">
              <img id="logo_img" :src="require('../../assets/images/color-customizer/color-1.png')" class="img-fluid logo_img" alt="#">
            </li>
            <li class="d-inline-block iq-mr-10">
              <a href="/conic-isv">{{ $t('Footer.Terms') }}</a>
            </li>
            <li class="d-inline-block">
              <a href="/conic-isv">{{ $t('Footer.Privacy') }}</a>
            </li>
          </ul>
        </div>
        <div class="col-auto">
          <div class="iq-copyright iq-ml-10">
            © {{ new Date().getFullYear() }} <a href="/conic-isv">Conic ISV</a> {{ $t('Footer.Rights') }}
          </div>
        </div>
      </div>
    </div>
  </FooterMain>
</template>

<script>
import FooterMain from '../sofbox/Partials/Footer/FooterMain'
import FooterLinks from '../sofbox/Partials/FooterComponents/FooterLinks'
import FooterAddress from '../sofbox/Partials/FooterComponents/FooterAddress'
export default {
  name: 'Footer',
  components: { FooterAddress, FooterLinks, FooterMain },
  data () {
    return {
      footerText: [
        { icon: true, iconClass: 'ion-ios-location-outline', text: 'Jordan - Amman' },
        { icon: true, iconClass: 'ion-ios-telephone-outline', text: '+962779502553' },
        { icon: true, iconClass: 'ion-ios-email-outline', text: 'hello@conic-isv.com' }
      ],
      footerPlatform: [{ section: [
        { href: '/conic-isv/contact-us', title: 'Linux' },
        { href: '/conic-isv/contact-us', title: 'Windows' },
        { href: '/conic-isv/contact-us', title: 'Web' },
        { href: '/conic-isv/contact-us', title: 'Android' }
      ]}],
      footerHome: [{ section: [
        { href: '/conic-isv', title: 'Home' },
        { href: '/about-us', title: 'About us' },
        { href: '/team', title: 'Our team' },
        { href: '/conic-isv', title: 'Portfolio' }
      ]}],
      footerCommunity: [{ section: [
        { href: '/conic-isv/contact-us', title: 'Knowledge' },
        { href: '/conic-isv/contact-us', title: 'Developers' },
        { href: '/faq', title: 'FAQ' },
        { href: '/conic-isv/contact-us', title: 'Forum' }
      ]}],
      footerCompany: [{ section: [
        { href: '/about-us', title: 'About' },
        { href: '/blog', title: 'Blog' },
        { href: '/conic-isv/contact-us', title: 'Press' },
        { href: '/careers', title: 'Careers' }
      ]}]
    }
  }
}
</script>

<style scoped>
</style>
