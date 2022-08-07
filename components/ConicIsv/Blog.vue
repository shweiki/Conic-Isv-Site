<template>
  <section id="blog" class="overview-block-ptb grey-bg iq-blog blog-section">
    <div class="container">
      <div class="row">
        <div class="col-sm-12">
          <div class="heading-title">
            <h3 class="title iq-tw-7">
              مجموعة أدوات الأعمال<br> لكل عمل
            </h3>
            <p>فيما يلي بعض أشهر مميزات نظامنا</p>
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
            data-margin="30" >
            <div class="item">
              <CardStyle1>
                <div slot="cardMedia">
                  <img class="img-fluid center-block" :src="require('../../assets/images/blog/reports.png')" alt="#">
                </div>
                <div slot="cardTitle">
                  <a >
                    <h5 class="iq-tw-7 iq-mb-10">تقارير مفصلة</h5>
                  </a>
                </div>
                <div slot="cardBody">
                  <p>كل ما تريد معرفته عن مجريات أعمالك ستجده بسهولة, من تقارير المبيعات والمشتريات و تقارير المنتجات و الأصناف وتقارير العملاء والموردين والدائنون والمدينون منهم</p>
                </div>
                <!-- <div slot="cardFooter">
                  <ul class="list-inline">
                    <li class="list-inline-item">
                      <a href="javascript:void(0)"><i class="fa fa-user-circle" aria-hidden="true" /> Tom Herry</a>
                    </li>
                    <li class="list-inline-item">
                      <a href="javascript:void(0)"><i class="fa fa-calendar" aria-hidden="true" /> 12 Aug 2017</a>
                    </li>
                    <li class="list-inline-item">
                      <a href="javascript:void(0)"><i class="fa fa-comment" aria-hidden="true" /> 5</a>
                    </li>
                  </ul>
                </div> -->
              </CardStyle1>
 </div>
            <div class="item">
              <CardStyle1>
                <div slot="cardMedia">
                  <div class="iq-bolg-video">
                    <img class="img-fluid center-block" :src="require('../../assets/images/blog/inventory.jpg')" alt="#">
                  </div>
                </div>
                <div slot="cardTitle">
                    <h5 class="iq-tw-7 iq-mb-10">إدارة المخزون</h5>
                </div>
                <div slot="cardBody">
                  <p>من خلال نظام إدارة المخزون لدينا, تستطيع إنشاء تصنفيات للمخزون وقوائم ووحدات قياس للأصناف وتتبع جميع حركات المخزون وأصنافه</p>
                </div>
              </CardStyle1>
            </div>
                       
            <div class="item">
              <CardStyle1>
                <div slot="cardMedia">
                  <div class="iq-bolg-video">
                    <img class="img-fluid center-block" :src="require('../../assets/images/blog/permissions.gif')" alt="#">
                  </div>
                </div>
                <div slot="cardTitle">
                    <h5 class="iq-tw-7 iq-mb-10">حسابات الأشخاص والصلاحيات</h5>
                </div>
                <div slot="cardBody">
                  <p>تستطيع من خلال النظام وبكل سهولة إنشاء حساب جديد وتحديد جميع صلاحياته ومتابعة العمليات في النظام والمستخدم الذي قام بها</p>
                </div>
              </CardStyle1>
            </div>
            <div class="item">
              <CardStyle1>
                <div slot="cardMedia">
                  <img class="img-fluid center-block" :src="require('../../assets/images/blog/accounting.jpg')" alt="#">
                  <div id="player2-container" class="players">
                    <!-- <div class="media-wrapper">
                      <audio id="player2" preload="none" controls>
                        <source src="http://www.largesound.com/ashborytour/sound/AshboryBYU.mp3" type="audio/mp3">
                      </audio>
                    </div> -->
                  </div>
                </div>
                <div slot="cardTitle">
                    <h5 class="iq-tw-7 iq-mb-10">المحاسبة</h5>
                </div>
                <div slot="cardBody">
                  <p>في نظام المحاسبة تستطيع إضافة القيود والحسابات وإدارة المقبوضات والحسابات البنكيةوالشيكات وغيرها من الأمور المالية</p>
                </div>
              </CardStyle1>
            </div>
            <div class="item">
              <CardStyle1>
                <div slot="cardMedia">
                  <img class="img-fluid center-block" :src="require('../../assets/images/blog/jard.png')" alt="#">
                </div>
                <div slot="cardTitle">
                  
                    <h5 class="iq-tw-7 iq-mb-10">نظام الجرد</h5>
                
                </div>
                <div slot="cardBody">
                  <p>يمكنك نظام الجرد من إحصاء المخزون لديك ومقارنته بالمخزون على المدخل على النظام سابقا, ومراجعة حركات الجرد القديمة
                  </p>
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
