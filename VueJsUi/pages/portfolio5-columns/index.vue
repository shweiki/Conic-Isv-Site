<template>
  <div>
    <breadcrumb title="Portfolio 5 columns" />
    <div class="main-content overflow">
      <portfolio />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import portfolio from '../../components/portfolio5-columns/portfolio'
export default {
  layout: 'ConicVTwoLayout2',
  components: {
    portfolio
  },

  mounted () {
    setTimeout(function () {
      Conic.index()
    }, 1000)
  }
}
</script>
