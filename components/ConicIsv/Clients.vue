<template>
  <div class="iq-our-clients iq-our-new white-bg iq-ptb-50">
    <div class="container">
      <div class="row">
        <div class="col-12 text-center iq-mb-30">
          <p class="conic-clients-heading">{{ $t('Clients.Heading') }}</p>
        </div>
      </div>
      <div class="row">
        <div class="col-lg-12 col-md-12">
          <div
            class="owl-carousel"
            data-autoplay="true"
            data-loop="true"
            data-nav="false"
            data-dots="false"
            data-items="5"
            data-items-laptop="5"
            data-items-tab="4"
            data-items-mobile="3"
            data-items-mobile-sm="2"
            data-margin="40"
          >
            <div v-for="(option, index) in images" :key="index" class="item conic-client-item">
              <img class="img-fluid center-block" :src="option.src" alt="Conic ISV client">
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Clients',
  data () {
    return {
      images: [
        { src: require('../../assets/images/clients/01.png') },
        { src: require('../../assets/images/clients/02.png') },
        { src: require('../../assets/images/clients/03.png') },
        { src: require('../../assets/images/clients/04.png') },
        { src: require('../../assets/images/clients/05.png') },
        { src: require('../../assets/images/clients/06.png') },
        { src: require('../../assets/images/clients/07.png') },
        { src: require('../../assets/images/clients/09.png') }
      ]
    }
  }
}
</script>

<style scoped>
.conic-clients-heading {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: #9ca3af;
  margin: 0;
}
.conic-client-item {
  opacity: 0.6;
  transition: opacity 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}
.conic-client-item:hover {
  opacity: 1;
}
</style>
