<template>
  <div>
    <breadcrumb title="Services" />
    <div class="main-content overflow">
      <feature />
      <about />
      <sales />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import feature from '../../components/services/feature'
import about from '../../components/services/about'
import sales from '../../components/services/sales'
export default {
  layout: 'ConicVTwoLayout2',
  components: {
    feature,
    about,
    sales
  },

  mounted () {
    setTimeout(function () {
      Conic.index()
    }, 1000)
  }
}
</script>
