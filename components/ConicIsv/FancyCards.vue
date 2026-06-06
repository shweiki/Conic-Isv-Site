<template>
  <section class="overview-block-ptb">
    <div class="container">
      <div class="row">
        <div class="col-sm-12">
          <div class="heading-title">
            <h3 class="title iq-tw-7" style="color: #fefefe;">
              {{ $t('FancyCards.Title') }}
            </h3>
            <p>{{ $t('FancyCards.Desc') }}</p>
          </div>
        </div>
        <div class="container">
          <div class="row">
            <div v-for="(option,index) in cardData" :key="index" class="col-sm-12 col-lg-3 col-md-6">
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
  </section>
</template>
<script>
export default {
  name: 'FancyCards',
  computed: {
    cardData () {
      return [
        { icon: 'ion-clipboard', title: this.$t('FancyCards.Card1Title'), text: this.$t('FancyCards.Card1Text') },
        { icon: 'ion-cash', title: this.$t('FancyCards.Card2Title'), text: this.$t('FancyCards.Card2Text') },
        { icon: 'ion-ios-color-wand', title: this.$t('FancyCards.Card3Title'), text: this.$t('FancyCards.Card3Text') },
        { icon: 'ion-checkmark', title: this.$t('FancyCards.Card4Title'), text: this.$t('FancyCards.Card4Text') }
      ]
    }
  }
}
</script>
