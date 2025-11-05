<template>
  <section>
    <h1 class="dashboard__title">{{ $t("message.dashboardTitle") }}</h1>
    <p class="dashboard__subtitle">
      {{ $t("message.dashboardSubtitle") }}
    </p>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
  name: "DashboardTitle",
})
export default class DashboardTitle extends Vue {}
</script>

<style lang="sass" scoped>
.dashboard__title
    font-size: 21px
    font-weight: 500

.dashboard__subtitle
    color: #808080
    font-size: 14px
    font-weight: 500
</style>
