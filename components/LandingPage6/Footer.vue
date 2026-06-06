<template>
  <FooterMain class="iq-footerr iq-pt-40 iq-pb-20">
    <div slot="footerContent">
      <div class="row">
        <div class="col-lg-3 col-md-6 col-sm-6 iq-mtb-20">
          <FooterLogo
            :section-image="navLogo"
            section-text="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
          />
        </div>
        <div class="col-lg-3 col-md-6 col-sm-6 iq-mtb-20">
          <FooterAddress :address-content="footerText" class="iq-contact"/>
        </div>
        <div class="col-lg-3 col-md-6 col-sm-6 iq-mtb-20">
          <FooterLinks title="Menu" :content="footerHome" />
        </div>
        <div class="col-lg-3 col-md-6 col-sm-6 iq-mtb-20">
          <FooterLinks title="Help" :content="footerHelp" />
        </div>
      </div>
      <hr>
      <div class="row iq-mt-20 align-items-center">
        <div class="col-lg-8 col-md-7 col-sm-12 text-left iq-font-dark">
          <div class="" >
            © 2021 Conic Developed by <b>iqonicthemes</b>.
          </div>
        </div>
        <div class="col-md-5 col-lg-4 col-sm-12 align-self-center">
          <ul class="info-share text-center text-sm-right">
            <li v-for="(option,index) in socialNavItems" :key="index">
              <a :href="option.href" v-html="option.icon" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  </FooterMain>
</template>

<script>
import FooterMain from '../sofbox/Partials/Footer/FooterMain'
import FooterLogo from '../sofbox/Partials/FooterComponents/FooterLogo'
import FooterAddress from '../sofbox/Partials/FooterComponents/FooterAddress'
import FooterLinks from '../sofbox/Partials/FooterComponents/FooterLinks'
import logoImg from '../../assets/images/logo-footer.png'

export default {
  name: 'Footer',
  components: { FooterLinks, FooterAddress, FooterLogo, FooterMain },
  data () {
    return {
      navLogo: logoImg,
      footerText: [
        {
          icon: true,
          iconClass: 'ion-ios-location-outline',
          text: 'Jordan - Amman'
        },
        {
          icon: true,
          iconClass: 'ion-ios-telephone-outline',
          text: '+962779502553'
        },
        {
          icon: true,
          iconClass: 'ion-ios-email-outline',
          text: 'hello@conic-isv.com'
        }
      ],
      footerHome: [
        {
          section: [
            {
              href: '/conic-isv',
              title: 'Home'
            },
            {
              href: '/conic-isv',
              title: 'About us'
            },
            {
              href: '/conic-isv',
              title: 'Our team'
            },
            {
              href: '/conic-isv',
              title: 'Portfolio'
            }
          ]
        },
        {
          section: [
            {
              href: '/conic-isv',
              title: 'FAQs'
            },
            {
              href: '/conic-isv',
              title: 'Blog'
            },
            {
              href: '/conic-isv',
              title: 'Our services'
            },
            {
              href: '/sofbox-saas/contact-us',
              title: 'Contact us'
            }
          ]
        }
      ],
      footerHelp: [
        {
          section: [
            {
              href: '/conic-isv',
              title: 'Help Center'
            },
            {
              href: '/conic-isv',
              title: 'Product'
            },
            {
              href: '/conic-isv',
              title: 'Tool'
            }
          ]
        }
      ],
      /*
      footerTextBottom = '© 2021 Conic Developed by <b>iqonicthemes</b>.',
*/

      socialNavItems: [
        { href: '/conic-isv', icon: '<i class="fab fa-twitter"></i>' },
        { href: '/conic-isv', icon: '<i class="fab fa-facebook-f"></i>' },
        { href: '/conic-isv', icon: '<i class="fab fa-google"></i>' },
        { href: '/conic-isv', icon: '<i class="fab fa-github"></i>' }
      ]
    }
  }
}
</script>

<style scoped></style>
