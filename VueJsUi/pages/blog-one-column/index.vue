<template>
  <div>
    <breadcrumb title="One column blog" />
    <div class="main-content overflow">
      <blog />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import blog from '../../components/onecolumnblog/blog'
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
