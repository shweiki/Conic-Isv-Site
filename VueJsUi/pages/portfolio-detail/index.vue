<template>
  <div>
    <breadcrumb title="Portfolio Details" />
    <div class="main-content overflow">
      <slider />
      <counter />
      <!-- <detail /> -->
      <portfolio />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import slider from '../../components/portfoliodetail/slider'
import counter from '../../components/portfoliodetail/counter'
// import detail from '../../components/portfoliodetail/detail'
import portfolio from '../../components/portfoliodetail/portfolio'
export default {
  layout: 'ConicVTwoLayout2',
  components: {
    slider,
    counter,
    // detail,
    portfolio
  },

  mounted () {
    setTimeout(function () {
      Conic.index()
    }, 1000)
  }
}
</script>
