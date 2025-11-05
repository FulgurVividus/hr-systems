<template>
  <section
    :class="['sidebar', { hide: !isSidebarVisible }]"
    :style="calcSidebarWidth()"
  >
    <div>
      <header class="sidebar__header">
        <span class="sidebar__header--title"
          ><v-icon>mdi-account-group</v-icon> HR System</span
        >
      </header>

      <div class="sidebar__navigation">
        <p class="sidebar__navigation--title">
          {{ $t("message.sideBarNavigation") }}
        </p>

        <ul class="sidebar__navigation--links">
          <li class="sidebar__navigation--link">
            <router-link to="/dashboard"
              ><v-icon small>mdi-view-dashboard</v-icon>
              {{ $t("message.sideBarLinkDashboard") }}</router-link
            >
          </li>
          <li class="sidebar__navigation--link">
            <router-link to="/workers"
              ><v-icon small>mdi-account-multiple</v-icon>
              {{ $t("message.sideBarLinkWorkers") }}</router-link
            >
          </li>
          <li class="sidebar__navigation--link">
            <router-link to="/analytics"
              ><v-icon small>mdi-chart-bar</v-icon>
              {{ $t("message.sideBarLinkAnalytics") }}</router-link
            >
          </li>
          <li class="sidebar__navigation--link">
            <router-link to="/profile"
              ><v-icon small>mdi-account</v-icon>
              {{ $t("message.sideBarLinkProfile") }}</router-link
            >
          </li>
        </ul>
      </div>

      <div class="sidebar__line"></div>

      <div class="sidebar__settings">
        <p class="sidebar__settings--title">
          {{ $t("message.sideBarSettings") }}
        </p>

        <div class="sidebar__settings--options">
          <button type="button" @click="toggleThemeMode">
            <v-icon small>{{
              darkThemeMode ? "mdi-weather-sunny" : "mdi-weather-night"
            }}</v-icon>
            {{
              darkThemeMode
                ? $t("message.sideBarModeLight")
                : $t("message.sideBarModeDark")
            }}
          </button>
          <button type="button" @click="changeLocale">
            <v-icon small>mdi-web</v-icon> {{ $t("message.sideBarLanguage") }}
          </button>
        </div>
      </div>
    </div>

    <div class="sidebar__signout">
      <div class="sidebar__signout--content" type="button">
        <img :src="userData.imageUrl" alt="Profile Image" />
        <span class="sidebar__signout--name">{{
          userData.fullName.split(" ")[0]
        }}</span>
        <button @click="logout">
          <v-icon small>mdi-logout</v-icon>
        </button>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
import { IProfileUser } from "@/types/profile-user.type";

@Component({
  name: "Sidebar",
})
export default class Sidebar extends Vue {
  windowWidth: number = window.innerWidth;
  isLanguageClicked: boolean = false;

  get isSidebarVisible(): boolean {
    return this.$store.getters.getSidebarVisibility;
  }

  get darkThemeMode(): boolean {
    return this.$vuetify.theme.dark;
  }

  get userData(): IProfileUser {
    return this.$store.getters.getUserProfile;
  }

  changeLocale(): void {
    this.isLanguageClicked = !this.isLanguageClicked;
    this.$i18n.locale = this.isLanguageClicked ? "en" : "ru";
    document.documentElement.lang = this.$i18n.locale;
  }

  toggleThemeMode(): void {
    this.$vuetify.theme.dark = !this.$vuetify.theme.dark;
  }

  updateWindowWidth() {
    this.windowWidth = window.innerWidth;
  }

  calcSidebarWidth(): object {
    let sidebarWidth: { width: string } = { width: `` };

    if (this.isSidebarVisible && this.windowWidth >= 1000) {
      sidebarWidth.width = `13%`;
    } else if (this.isSidebarVisible && this.windowWidth <= 700) {
      sidebarWidth.width = `35%`;
    } else if (this.isSidebarVisible === false) {
      sidebarWidth.width = `0%`;
    }

    return sidebarWidth;
  }

  logout(): void {
    this.$store.dispatch("logout");
    this.$router.replace("/authentication");
  }

  mounted() {
    window.addEventListener("resize", this.updateWindowWidth);
  }

  beforeDestroy() {
    window.removeEventListener("resize", this.updateWindowWidth);
  }
}
</script>

<style lang="sass" scoped>
.sidebar
  background-color: var(--v-sidebarBackgroundColor-base)
  border-right: 1px solid var(--v-mainBorderColor-base)
  padding: 15px 0
  display: flex
  flex-direction: column
  justify-content: space-between
  transition: width 0.3s ease-out
  overflow-y: auto

  .sidebar__header
    display: flex
    align-items: center
    gap: 6px

    .sidebar__header--title
      font-weight: bold
      padding-left: 35px
      display: flex
      align-items: flex-end
      gap: 5px

  .sidebar__navigation
    margin-top: 40px
    padding: 0 15px

    .sidebar__navigation--title
      margin: 0px
      font-size: small

    .sidebar__navigation--links
      padding: 0px
      margin-top: 5px
      display: flex
      flex-direction: column
      align-items: flex-start
      gap: 5px

      .sidebar__navigation--link
        display: block
        font-size: medium
        padding: 5px 0
        width: 100%

        a
          color: var(--v-sidebarLinkTextColor-base) !important

  .sidebar__line
    margin: 20px 0
    width: 100%
    background-color: var(--v-mainBorderColor-base)
    height: 1px

  .sidebar__settings
    padding: 0 15px

    .sidebar__settings--title
      margin: 0px
      font-size: small

    .sidebar__settings--options
      margin-top: 5px
      display: flex
      flex-direction: column
      align-items: flex-start
      gap: 5px

      button
          font-size: medium

  .sidebar__signout
    padding: 0 15px
    display: flex

    .sidebar__signout--content
      display: flex
      align-items: center
      gap: 15px

      img
        width: 30px
        height: 30px
        border-radius: 50%
        margin: 20px auto
        object-fit: cover
        background-position: center

    .sidebar__signout--name
      font-size: medium

.hide *
  display: none
  opacity: 0

.sidebar:not(.hide)
  transition: all ease-out
</style>
