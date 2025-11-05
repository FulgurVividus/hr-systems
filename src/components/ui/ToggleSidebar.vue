<template>
  <section>
    <button type="button" @click="handleToggleSidebar" class="dashboard-button">
      <v-icon medium>mdi-view-dashboard-variant-outline</v-icon>
    </button>

    <span class="hr-system">HR System</span>

    <v-icon>mdi-arrow-right</v-icon>

    <span class="route-path">{{ routePath }}</span>
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";

@Component({
  name: "ToggleSidebar",
})
export default class ToggleSidebar extends Vue {
  handleToggleSidebar(): void {
    this.$store.commit("toggleSidebarVisibility");
  }

  get routePath(): string {
    let routeName: string = "";

    switch (this.$route.path.split("/")[1]) {
      case "dashboard":
        routeName = this.$t("message.sideBarLinkDashboard") as string;
        break;

      case "workers":
        routeName = this.$t("message.sideBarLinkWorkers") as string;
        break;

      case "analytics":
        routeName = this.$t("message.sideBarLinkAnalytics") as string;
        break;

      case "profile":
        routeName = this.$t("message.sideBarLinkProfile") as string;
        break;

      default:
        break;
    }

    return routeName;
  }
}
</script>

<style lang="sass" scoped>
section
  margin-bottom: 30px
  display: flex
  align-items: center
  gap: 20px

.dashboard-button
  padding: 1px
  border-radius: 5px
  transition: all 0.1s ease

  &:hover
    background-color: #D8D8D8

.icon
  width: 15px
  height: 15px

.hr-system
  color: #808080
  font-size: small

.route-path
  font-size: small
</style>
