<template>
  <section class="overview-block-ptb conic-fancy-section">
    <div class="container">
      <div class="row">
        <div class="col-sm-12">
          <div class="heading-title">
            <h3 class="title iq-tw-7">
              {{ $t('FancyCards.Title') }}
            </h3>
            <p>{{ $t('FancyCards.Desc') }}</p>
          </div>
        </div>
        <div class="col-sm-12">
          <div class="row">
            <div v-for="(option,index) in cardData" :key="index" class="col-sm-12 col-lg-3 col-md-6 iq-mb-20">
              <div class="conic-feature-card">
                <div class="conic-feature-number">{{ String(index + 1).padStart(2, '0') }}</div>
                <FancyCard
                  :icon="option.icon"
                  :title="option.title"
                  :text="option.text"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.conic-fancy-section {
  background: #f8fafc;
}
.conic-feature-card {
  position: relative;
  padding-top: 12px;
}
.conic-feature-number {
  position: absolute;
  top: -8px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 3.5rem;
  font-weight: 900;
  color: rgba(74, 196, 243, 0.10);
  line-height: 1;
  pointer-events: none;
  user-select: none;
  letter-spacing: -2px;
}
</style>
<script>
export default {
  name: 'FancyCards',
  computed: {
    cardData () {
      return [
        { icon: 'ion-ios-analytics', title: this.$t('FancyCards.Card1Title'), text: this.$t('FancyCards.Card1Text') },
        { icon: 'ion-ios-time', title: this.$t('FancyCards.Card2Title'), text: this.$t('FancyCards.Card2Text') },
        { icon: 'ion-ios-settings', title: this.$t('FancyCards.Card3Title'), text: this.$t('FancyCards.Card3Text') },
        { icon: 'ion-ios-checkmark-circle', title: this.$t('FancyCards.Card4Title'), text: this.$t('FancyCards.Card4Text') }
      ]
    }
  }
}

</script>
