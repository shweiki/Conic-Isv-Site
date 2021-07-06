<template>
  <div>
    <breadcrumb title="FAQ" />
    <div class="main-content overflow">
      <faq />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import faq from '../../components/faq/faq'
export default {
  layout: 'ConicVTwoLayout2',
  components: {
    faq
  },

  mounted () {
    setTimeout(function () {
      Conic.index()
    }, 1000)
  }
}
</script>
