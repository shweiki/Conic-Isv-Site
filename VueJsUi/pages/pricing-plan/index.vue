<template>
  <div>
    <breadcrumb title="Pricing Plans" />
    <div class="main-content overflow">
      <pricing />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import pricing from '../../components/pricing-plan/pricing'
export default {
  layout: 'ConicVTwoLayout2',
  components: {
    pricing
  },

  mounted () {
    setTimeout(function () {
      Conic.index()
    }, 1000)
  }
}
</script>
