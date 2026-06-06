<template>
  <section class="overview-block-ptb blue-bg text-center">
    <div class="container">
      <div class="row">
        <div class="col-sm-12">
          <h3 class="iq-tw-7 iq-mb-30 iq-font-white">
            {{ $t('Overview.Title') }}
          </h3>
          <p class="iq-font-white iq-mb-30">
            {{ $t('Overview.Desc') }}
          </p>
          <a href="/sofbox-saas/contact-us" class="button bt-black">{{ $t('Overview.Btn') }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Overview'
}
</script>

<style scoped>
</style>
