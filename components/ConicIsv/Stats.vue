<template>
  <section class="conic-stats-strip">
    <div class="container">
      <div class="row text-center">
        <div v-for="(stat, index) in stats" :key="index" class="col-6 col-md-3">
          <div class="conic-stat-item" :class="{ 'no-divider': index === stats.length - 1 }">
            <div class="conic-stat-value">{{ stat.value }}</div>
            <div class="conic-stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Stats',
  computed: {
    stats () {
      return [
        { value: this.$t('Stats.Stat1Value'), label: this.$t('Stats.Stat1Label') },
        { value: this.$t('Stats.Stat2Value'), label: this.$t('Stats.Stat2Label') },
        { value: this.$t('Stats.Stat3Value'), label: this.$t('Stats.Stat3Label') },
        { value: this.$t('Stats.Stat4Value'), label: this.$t('Stats.Stat4Label') }
      ]
    }
  }
}
</script>

<style scoped>
.conic-stats-strip {
  background: linear-gradient(135deg, #112240 0%, #1a3c6e 55%, #0d4680 100%);
  padding: 52px 0;
  border-top: 1px solid rgba(74, 196, 243, 0.2);
  border-bottom: 1px solid rgba(74, 196, 243, 0.2);
}

.conic-stat-item {
  padding: 16px 24px;
  position: relative;
}

.conic-stat-item::after {
  content: '';
  position: absolute;
  right: 0;
  top: 15%;
  height: 70%;
  width: 1px;
  background: rgba(74, 196, 243, 0.25);
}

.conic-stat-item.no-divider::after {
  display: none;
}

.conic-stat-value {
  font-size: 3rem;
  font-weight: 800;
  color: #4ac4f3;
  line-height: 1;
  margin-bottom: 10px;
  letter-spacing: -1px;
}

.conic-stat-label {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.65);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 500;
}

@media (max-width: 767px) {
  .conic-stat-value { font-size: 2.2rem; }
  .conic-stat-item::after { display: none; }
  .conic-stat-item {
    padding: 16px 8px;
    border-bottom: 1px solid rgba(74, 196, 243, 0.15);
    margin-bottom: 4px;
  }
  .col-6:nth-child(odd) .conic-stat-item { border-right: 1px solid rgba(74, 196, 243, 0.15); }
}
</style>
