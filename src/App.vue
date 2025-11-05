<template>
  <v-app>
    <div id="app">
      <Sidebar v-if="!isAuthRoute" />

      <main class="main">
        <ToggleSidebar v-if="!isAuthRoute" />
        <router-view />
      </main>
    </div>
  </v-app>
</template>

<script lang="ts">
import { Vue, Component, Watch } from "vue-property-decorator";
import Sidebar from "./components/sidebar/Sidebar.vue";
import ToggleSidebar from "./components/ui/ToggleSidebar.vue";

@Component({
  name: "App",
  components: {
    Sidebar,
    ToggleSidebar,
  },
})
export default class App extends Vue {
  get isAuthRoute(): boolean {
    return ["authentication", "otp"].includes(this.$route.name ?? "");
  }

  get isAuthed(): boolean {
    return this.$store.getters.getIsAuthed;
  }

  created() {
    document.documentElement.lang = "ru";
  }

  autoLogout(): void {
    const logoutAfter: number = 60 * 60 * 1000;

    if (this.isAuthed) {
      setTimeout(() => {
        this.$store.dispatch("logout");
        this.$router.replace("/authentication");
      }, logoutAfter);
    }
  }

  mounted() {
    if (this.isAuthed) {
      this.autoLogout();
    }
  }

  @Watch("isAuthed")
  onIsAuthedChanged(newVal: boolean) {
    if (newVal) {
      this.autoLogout();
    }
  }
}
</script>

<style lang="scss">
* {
  margin: 0;
  padding: 0;
  border: none;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

img {
  display: block;
  max-width: 100%;
  user-select: none;
}

svg {
  user-select: none;
}

html {
  height: 100%;
  scroll-behavior: smooth;
}

body {
  min-height: 100%;
  font-family: sans-serif !important;
}

a {
  text-decoration: none;
  color: #202020 !important;
  user-select: none;
}

ul,
li {
  list-style: none;
}

p {
  margin: 0 !important;
}

#app {
  display: flex;
  height: 100dvh;
}

.main {
  flex: 1;
  padding: 15px;
  overflow-y: auto;
  height: 100dvh;
}

.router-link-exact-active {
  font-weight: bold;
  background-color: var(--v-sidebarLinkBackgroundColor-base);
  border-radius: 5px;
  display: block;
}

.v-application {
  background-color: var(--v-mainBackgroundColor-base) !important;
}
</style>
