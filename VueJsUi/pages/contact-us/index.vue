<template>
  <div>
    <breadcrumb title="Contact US" />
    <div class="main-content overflow">
      <contact />
      <getintouch />
    </div>
  </div>
</template>
<script>
import { Conic } from '../../assets/app/app'
import contact from '@/components/contact-us/contact'
import getintouch from '../../components/contact-us/getintouch'
export default {
  layout: 'ConicVTwoLayout2',
  components: {
    contact,
    getintouch
  },

  mounted () {
    setTimeout(function () {
      Conic.index()
    }, 1000)
  }
}
</script>
