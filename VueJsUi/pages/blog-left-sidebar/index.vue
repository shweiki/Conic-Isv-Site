<template>
  <div>
    <breadcrumb title="Left Sidebar Grid" />
    <div class="main-content overflow">
      <blog />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import blog from '../../components/blogleftsidebar/blog'
export default {
  layout: 'ConicVTwoLayout2',
  components: {
    blog
  },

  mounted () {
    setTimeout(function () {
      Conic.index()
    }, 1000)
  }
}
</script>
