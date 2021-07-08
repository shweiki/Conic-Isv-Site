<template>
  <section class="overview-block-ptb">
    <div class="container">
      <div class="row">
        <div class="col-sm-12">
          <div class="heading-title">
            <h3 class="title iq-tw-7" style="color: #fefefe;">
              Your business is complex, Conic makes it easier.
            </h3>
            <p>All the technology you need to run your business on one easy-to-use platform.</p>
          </div>
        </div>

        <div class="container">
          <div class="row">
            <div v-for="(option,index) in cardData" :key="index" class="col-sm-12 col-lg-3 col-md-6">
              <FancyCard
                :icon="option.icon"
                :title="option.title"
                :text="option.text"></FancyCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  name: 'About',

  data () {
    return {
      cardData: [
        {
          icon: 'ion-clipboard',
          title: 'Dashboard and Analytics',
          text: 'Run real-time reports and see how your business is doing'

        },

        {
          icon: 'ion-cash',
          title: 'Save Time and Money',
          text: 'You can use color schemes as you need.'
        },

        {
          icon: 'ion-ios-color-wand',
          title: 'easy to use',
          text: 'You can change the fonts of the website.'
        },

        {
          icon: 'ion-checkmark',
          title: 'design and power',
          text: 'Clean code which can be understood.'
        }

      ]
    }
  }
}

</script>
