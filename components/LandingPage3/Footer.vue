<template>
  <FooterMain footer-class="iq-footerr iq-pt-40 iq-pb-20">
    <div slot="footerContent">
      <div class="row">
        <div class="col-lg-2 col-md-4 col-sm-6 iq-mtb-20">
          <FooterLinks title="Platforms" :content="footerPlatform" />
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6 iq-mtb-20">
          <FooterLinks title="Menu" :content="footerHome" />
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6 iq-mtb-20">
          <FooterLinks title="Community" :content="footerCommunity" />
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6 iq-mtb-20">
          <FooterLinks title="Company" :content="footerCompany" />
        </div>
        <div class="col-lg-3 col-md-6 col-sm-6 iq-mtb-20">
          <FooterAddress :address-content="footerText" address-color="black" address-class="iq-contact" address-title="Address" />
        </div>
      </div>
      <hr>
      <div class="row iq-mt-20 align-items-center">
        <div class="col-auto mr-auto">
          <ul class="link">
            <li class="d-inline-block img-fluid">
              <img id="logo_img" class="img-fluid logo_img" :src="require('../../assets/images/color-customizer/color-1.png')" alt="#">
            </li>
            <li class="d-inline-block iq-mr-10">
              <a href="/conic-isv">Term and Condition</a>
            </li>
            <li class="d-inline-block">
              <a href="/conic-isv"> Privacy Policy</a>
            </li>
          </ul>
        </div>
        <div class="col-auto">
          <div class="iq-copyright iq-ml-10">
            © 2021 <a href="index-12.html">Conic-isv</a> All Rights Reserved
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

      footerPlatform: [
        {
          section: [
            {
              href: '/conic-isv',
              title: 'Linux'
            },
            {
              href: '/conic-isv',
              title: 'Windows'
            },
            {
              href: '/conic-isv',
              title: 'Web'
            },
            {
              href: '/conic-isv',
              title: 'Android'
            }
          ]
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
        }

      ],

      footerCommunity: [
        {
          section: [
            {
              href: '/conic-isv',
              title: 'Knowledge'
            },
            {
              href: '/conic-isv',
              title: 'Developers'
            },
            {
              href: '/conic-isv',
              title: 'FAQ'
            },
            {
              href: '/conic-isv',
              title: 'Forum'
            }
          ]
        }
      ],

      footerCompany: [
        {
          section: [
            {
              href: '/conic-isv',
              title: 'About'
            },
            {
              href: '/conic-isv',
              title: 'Blog'
            },
            {
              href: '/conic-isv',
              title: 'Press'
            },
            {
              href: '/conic-isv',
              title: 'Careers'
            }
          ]
        }
      ]
    }
  }
}
</script>

<style scoped>

</style>
