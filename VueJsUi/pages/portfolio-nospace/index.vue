<template>
  <div>
    <breadcrumb title="Portfolio No space" />
    <div class="main-content overflow">
      <portfolio />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import portfolio from '../../components/portfolio-nospace/portfolio'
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
