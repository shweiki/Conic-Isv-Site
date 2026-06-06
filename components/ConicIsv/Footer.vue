<template>
  <FooterMain footer-class="iq-footerr conic-footer">
    <div slot="footerContent">
      <div class="row conic-footer-top">

        <!-- Brand column -->
        <div class="col-lg-4 col-md-12 conic-footer-col">
          <div class="conic-footer-brand">
            <img :src="require('../../assets/images/logo.png')" class="conic-footer-logo" alt="Conic ISV">
            <p class="conic-footer-tagline">{{ $t('Footer.Tagline') }}</p>
            <div class="conic-footer-social">
              <a href="mailto:hello@conic-isv.com" class="conic-social-link" aria-label="Email">
                <i class="ion-ios-email-outline" />
              </a>
              <a href="tel:+962779502553" class="conic-social-link" aria-label="Phone">
                <i class="ion-ios-telephone-outline" />
              </a>
              <a href="/conic-isv/contact-us" class="conic-social-link" aria-label="Contact">
                <i class="ion-ios-chatbubble-outline" />
              </a>
            </div>
          </div>
        </div>

        <!-- Platforms -->
        <div class="col-lg-2 col-md-4 col-sm-6 conic-footer-col">
          <FooterLinks :content="footerPlatform" :title="$t('Footer.PlatformsTitle')" />
        </div>

        <!-- Quick Links -->
        <div class="col-lg-2 col-md-4 col-sm-6 conic-footer-col">
          <FooterLinks :content="footerSupport" :title="$t('Footer.SupportTitle')" />
        </div>

        <!-- Contact info -->
        <div class="col-lg-4 col-md-4 col-sm-12 conic-footer-col">
          <FooterAddress
            :address-content="footerText"
            address-color="black"
            address-class="iq-contact"
            :address-title="$t('Footer.AddressTitle')"
          />
        </div>

      </div>

      <div class="conic-footer-divider" />

      <div class="row conic-footer-bottom align-items-center">
        <div class="col-md-6 col-sm-12">
          <div class="conic-copyright">
            © {{ new Date().getFullYear() }} <a href="/conic-isv">Conic ISV</a>. {{ $t('Footer.Rights') }}
          </div>
        </div>
        <div class="col-md-6 col-sm-12 conic-footer-legal">
          <a href="/conic-isv/contact-us">{{ $t('Footer.Terms') }}</a>
          <span class="conic-footer-dot">·</span>
          <a href="/conic-isv/contact-us">{{ $t('Footer.Privacy') }}</a>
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
        { icon: true, iconClass: 'ion-ios-location-outline', text: 'Jordan – Amman' },
        { icon: true, iconClass: 'ion-ios-telephone-outline', text: '+962 77 950 2553' },
        { icon: true, iconClass: 'ion-ios-email-outline', text: 'hello@conic-isv.com' }
      ],
      footerPlatform: [{ section: [
        { href: '/conic-isv/contact-us', title: 'Linux' },
        { href: '/conic-isv/contact-us', title: 'Windows' },
        { href: '/conic-isv/contact-us', title: 'Web' },
        { href: '/conic-isv/contact-us', title: 'Android' }
      ]}],
      footerSupport: [{ section: [
        { href: '/conic-isv', title: 'Home' },
        { href: '/conic-isv#how-it-works', title: 'About Us' },
        { href: '/conic-isv#software-features', title: 'Services' },
        { href: '/conic-isv#great-screenshots', title: 'Products' },
        { href: '/conic-isv/contact-us', title: 'Contact' }
      ]}]
    }
  }
}
</script>

<style scoped>
.conic-footer {
  padding-top: 56px;
  padding-bottom: 24px;
}

/* Column spacing */
.conic-footer-top {
  row-gap: 40px;
}
.conic-footer-col {
  padding-bottom: 8px;
}

/* Brand block */
.conic-footer-brand {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.conic-footer-logo {
  max-height: 40px;
  width: auto;
}
.conic-footer-tagline {
  font-size: 0.88rem;
  color: #6b7280;
  line-height: 1.65;
  margin: 0;
  max-width: 300px;
}
.conic-footer-social {
  display: flex;
  gap: 10px;
}
.conic-social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #f3f4f6;
  color: #6b7280;
  font-size: 1.1rem;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}
.conic-social-link:hover {
  background: var(--primary-theme-color);
  color: #fff;
}

/* Divider */
.conic-footer-divider {
  border-top: 1px solid #e5e7eb;
  margin: 36px 0 24px;
}

/* Bottom bar */
.conic-copyright {
  font-size: 0.85rem;
  color: #9ca3af;
}
.conic-copyright a {
  color: #6b7280;
  font-weight: 500;
}
.conic-copyright a:hover {
  color: var(--primary-theme-color);
}
.conic-footer-legal {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.85rem;
}
.conic-footer-legal a {
  color: #9ca3af;
  text-decoration: none;
}
.conic-footer-legal a:hover {
  color: var(--primary-theme-color);
}
.conic-footer-dot {
  color: #d1d5db;
}

@media (max-width: 767px) {
  .conic-footer-legal {
    margin-top: 8px;
  }
}
@media (min-width: 768px) {
  .conic-footer-legal {
    justify-content: flex-end;
  }
}
</style>
