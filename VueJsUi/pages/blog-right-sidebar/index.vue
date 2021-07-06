<template>
  <div>
    <breadcrumb title="Right Sidebar Grid" />
    <div class="main-content overflow">
      <blog />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import blog from '../../components/blogrightsidebar/blog'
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
