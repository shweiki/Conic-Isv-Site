<template>
  <section id="blog" class="overview-block-ptb grey-bg iq-blog blog-section">
    <div class="container">
      <div class="row">
        <div class="col-sm-12">
          <div class="heading-title">
            <h3 class="title iq-tw-7">
              {{ $t('Blog.Title') }}
            </h3>
            <p>{{ $t('Blog.Desc') }}</p>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-sm-12">
          <div
            class="owl-carousel"
            data-autoplay="true"
            data-loop="true"
            data-nav="false"
            data-dots="true"
            data-items="3"
            data-items-laptop="3"
            data-items-tab="2"
            data-items-mobile="2"
            data-items-mobile-sm="1"
            data-margin="30"
          >
            <div class="item">
              <CardStyle1>
                <div slot="cardMedia">
                  <img class="img-fluid center-block" :src="require('../../assets/images/blog/reports.png')" alt="#">
                </div>
                <div slot="cardTitle">
                  <h5 class="iq-tw-7 iq-mb-10">{{ $t('Blog.Card1Title') }}</h5>
                </div>
                <div slot="cardBody">
                  <p>{{ $t('Blog.Card1Text') }}</p>
                </div>
              </CardStyle1>
            </div>
            <div class="item">
              <CardStyle1>
                <div slot="cardMedia">
                  <img class="img-fluid center-block" :src="require('../../assets/images/blog/inventory.jpg')" alt="#">
                </div>
                <div slot="cardTitle">
                  <h5 class="iq-tw-7 iq-mb-10">{{ $t('Blog.Card2Title') }}</h5>
                </div>
                <div slot="cardBody">
                  <p>{{ $t('Blog.Card2Text') }}</p>
                </div>
              </CardStyle1>
            </div>
            <div class="item">
              <CardStyle1>
                <div slot="cardMedia">
                  <img class="img-fluid center-block" :src="require('../../assets/images/blog/permissions.gif')" alt="#">
                </div>
                <div slot="cardTitle">
                  <h5 class="iq-tw-7 iq-mb-10">{{ $t('Blog.Card3Title') }}</h5>
                </div>
                <div slot="cardBody">
                  <p>{{ $t('Blog.Card3Text') }}</p>
                </div>
              </CardStyle1>
            </div>
            <div class="item">
              <CardStyle1>
                <div slot="cardMedia">
                  <img class="img-fluid center-block" :src="require('../../assets/images/blog/accounting.jpg')" alt="#">
                </div>
                <div slot="cardTitle">
                  <h5 class="iq-tw-7 iq-mb-10">{{ $t('Blog.Card4Title') }}</h5>
                </div>
                <div slot="cardBody">
                  <p>{{ $t('Blog.Card4Text') }}</p>
                </div>
              </CardStyle1>
            </div>
            <div class="item">
              <CardStyle1>
                <div slot="cardMedia">
                  <img class="img-fluid center-block" :src="require('../../assets/images/blog/jard.png')" alt="#">
                </div>
                <div slot="cardTitle">
                  <h5 class="iq-tw-7 iq-mb-10">{{ $t('Blog.Card5Title') }}</h5>
                </div>
                <div slot="cardBody">
                  <p>{{ $t('Blog.Card5Text') }}</p>
                </div>
              </CardStyle1>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  name: 'Blog'
}
</script>
