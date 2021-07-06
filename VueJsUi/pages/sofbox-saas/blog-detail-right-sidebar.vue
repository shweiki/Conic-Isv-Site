<template>
  <div>
    <BlackBannerStyle1 title="Blog Detail right Sidebar">
      <template v-slot:bannerLinks>
        <ol class="breadcrumb title">
          <li class="breadcrumb-item">
            <a href="index.html" class="">Home</a>
          </li>
          <li class="breadcrumb-item active" aria-current="page">
            Blogs
          </li>
        </ol>
      </template>
    </BlackBannerStyle1>
    <div class="main-content">
      <section class="iq-blogs">
        <div class="container">
          <div class="row">
            <div class="col-md-8">
              <Detail />
            </div>
            <div class="col-lg-4 ">
              <BlackSidebar />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  </div>
</template>

<script>
import { Conic } from '../../assets/app/app'
import Footer from '../../components/Conic-sass/Footer'
import Detail from '../../components/Conic-sass/Detail'
export default {
  name: 'Index',
  layout: 'ConicSass',
  components: {
    Footer,
    Detail
  },
  mounted () {
    Conic.index()
  }
}
</script>
