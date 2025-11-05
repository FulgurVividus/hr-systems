<template>
  <section>
    <h1 class="analytics__title">{{ $t("message.analyticsTitle") }}</h1>
    <p class="analytics__subtitle">
      {{ $t("message.analyticsSubtitle") }}
    </p>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
  name: "AnalyticsHeader",
})
export default class AnalyticsHeader extends Vue {}
</script>

<style lang="sass" scoped>
.analytics__title
    font-size: 21px
    font-weight: 500

.analytics__subtitle
    color: #808080
    font-size: 14px
    font-weight: 500
</style>
