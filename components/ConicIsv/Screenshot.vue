<template>
  <section id="great-screenshots" class="overview-block-ptb iq-tab horizontal blue-bg">
    <div class="container">
      <div class="row">
        <div class="col-sm-12">
          <div class="heading-title iq-font-white white">
            <h3 class="title iq-tw-7 iq-font-white">
              {{ $t('Screenshot.Title') }}
            </h3>
            <p>{{ $t('Screenshot.Desc') }}</p>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-md-12">
          <ul id="pills-tab2" class="nav nav-pills tabs-left justify-content-center" role="tablist">
            <li v-for="(tab, index) in tabs" :key="index" class="nav-item iq-r-mb-15">
              <a
                :id="tab.id"
                class="nav-link sof-box"
                :class="tab.active ? 'active1' : ''"
                data-toggle="pill"
                :href="'#' + tab.href"
                role="tab"
                :aria-controls="tab.href"
                @click.prevent="tabActive(tab.href)"
              >
                <i :class="tab.icon" /> {{ tab.title }}
              </a>
            </li>
          </ul>
          <div class="tab-content iq-mt-30">
            <div v-for="(tab, index) in tabs" :id="tab.href" :key="index" class="tab-pane" :class="tab.active ? 'active' : ''">
              <div class="row" :class="index % 2 === 0 ? 'flex-row-reverse' : ''">
                <div class="col-lg-6 col-md-6">
                  <img :src="tab.img" class="img-fluid iq-pr-50" :alt="tab.title">
                </div>
                <div class="col-lg-6 col-md-6 text-left align-self-center">
                  <h3 class="iq-tw-7 iq-font-white">{{ $t(tab.contentTitleKey) }}</h3>
                  <p class="iq-mt-20 iq-font-white">{{ $t(tab.contentDescKey) }}</p>
                  <a href="/conic-isv/contact-us" class="button bt-black iq-mt-20">{{ $t('Screenshot.Btn') }}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="clearfix" />
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Screenshot',
  computed: {
    tabs () {
      return [
        {
          id: 'pos-tab',
          href: 'pos',
          title: this.$t('Screenshot.Tab1'),
          active: true,
          icon: 'ion-ios-cart',
          img: require('../../assets/images/product/07.png'),
          contentTitleKey: 'Screenshot.Tab1ContentTitle',
          contentDescKey: 'Screenshot.Tab1ContentDesc'
        },
        {
          id: 'cash-tab',
          href: 'cash',
          title: this.$t('Screenshot.Tab2'),
          active: false,
          icon: 'ion-ios-unlocked-outline',
          img: require('../../assets/images/product/06.png'),
          contentTitleKey: 'Screenshot.Tab2ContentTitle',
          contentDescKey: 'Screenshot.Tab2ContentDesc'
        },
        {
          id: 'inventory-tab',
          href: 'inventory',
          title: this.$t('Screenshot.Tab3'),
          active: false,
          icon: 'ion-ios-box-outline',
          img: require('../../assets/images/product/05.png'),
          contentTitleKey: 'Screenshot.Tab3ContentTitle',
          contentDescKey: 'Screenshot.Tab3ContentDesc'
        },
        {
          id: 'reports-tab',
          href: 'reports',
          title: this.$t('Screenshot.Tab4'),
          active: false,
          icon: 'ion-ios-analytics',
          img: require('../../assets/images/product/07.png'),
          contentTitleKey: 'Screenshot.Tab4ContentTitle',
          contentDescKey: 'Screenshot.Tab4ContentDesc'
        }
      ]
    }
  },
  methods: {
    tabActive (href) {
      const jquery = window.$
      jquery('.tab-content .tab-pane').removeClass('active')
      jquery('#pills-tab2 .nav-link').removeClass('active1')
      jquery('#' + href).addClass('active')
      jquery('#pills-tab2 .nav-link[href="#' + href + '"]').addClass('active1')
    }
  }
}
</script>
