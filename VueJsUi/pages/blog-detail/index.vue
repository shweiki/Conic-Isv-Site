<template>
  <div>
    <breadcrumb title="Blog Detail" />
    <div class="main-content overflow">
      <detail />
      <post />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import detail from '../../components/blogdetail/details'
import post from '../../components/blogdetail/post'
export default {
  layout: 'ConicVTwoLayout2',
  components: {
    detail,
    post
  },

  mounted () {
    setTimeout(function () {
      Conic.index()
    }, 1000)
  }
}
</script>
