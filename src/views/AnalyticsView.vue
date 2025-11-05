<template>
  <section>
    <AnalyticsHeader />

    <Analytics />
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import AnalyticsHeader from "@/components/analytics-view/AnalyticsHeader.vue";
import Analytics from "@/components/analytics-view/Analytics.vue";

@Component({
  name: "AnalyticsView",
  components: {
    AnalyticsHeader,
    Analytics,
  },
})
export default class AnalyticsView extends Vue {}
</script>

<style lang="sass" scoped></style>
