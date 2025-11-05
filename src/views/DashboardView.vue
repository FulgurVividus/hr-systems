<template>
  <section>
    <DashboardTitle />

    <DashboardCards />

    <div class="weather-converter">
      <DashboardWeather />
      <DashboardConverter />
    </div>

    <DashboardNotifications />
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
import DashboardTitle from "@/components/dashboard-view/DashboardTitle.vue";
import DashboardCards from "@/components/dashboard-view/DashboardCards.vue";
import DashboardWeather from "@/components/dashboard-view/DashboardWeather.vue";
import DashboardConverter from "@/components/dashboard-view/DashboardConverter.vue";
import DashboardNotifications from "@/components/dashboard-view/DashboardNotifications.vue";

@Component({
  name: "DashboardView",
  components: {
    DashboardTitle,
    DashboardCards,
    DashboardWeather,
    DashboardConverter,
    DashboardNotifications,
  },
})
export default class DashboardView extends Vue {}
</script>

<style lang="sass" scoped>
.weather-converter
  margin-top: 30px
  display: grid
  grid-template-columns: repeat(2, 1fr)
  gap: 30px

  @media (max-width: 850px)
    grid-template-columns: repeat(1, 1fr)
</style>
