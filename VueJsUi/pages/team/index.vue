<template>
  <div>
    <breadcrumb title="Team" />
    <div class="main-content overflow">
      <services />
      <team />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import services from '../../components/team/services'
import team from '../../components/team/team'
export default {
  layout: 'ConicVTwoLayout2',
  components: {
    services,
    team
  },

  mounted () {
    setTimeout(function () {
      Conic.index()
    }, 1000)
  }
}
</script>
