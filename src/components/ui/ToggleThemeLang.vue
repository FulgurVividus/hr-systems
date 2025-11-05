<template>
  <section>
    <div class="buttons">
      <button type="button" @click="toggleThemeMode">
        <v-icon medium>{{
          darkThemeMode ? "mdi-weather-sunny" : "mdi-weather-night"
        }}</v-icon>
      </button>
      <button type="button" @click="changeLocale">
        <v-icon medium>mdi-web</v-icon>
      </button>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
  name: "ToggleThemeLang",
})
export default class ToggleThemeLang extends Vue {
  isLanguageClicked: boolean = false;

  get darkThemeMode(): boolean {
    return this.$vuetify.theme.dark;
  }

  toggleThemeMode(): void {
    this.$vuetify.theme.dark = !this.$vuetify.theme.dark;
  }

  changeLocale(): void {
    this.isLanguageClicked = !this.isLanguageClicked;
    this.$i18n.locale = this.isLanguageClicked ? "en" : "ru";
    document.documentElement.lang = this.$i18n.locale;
  }
}
</script>

<style lang="sass" scoped>
.buttons
  display: flex
  justify-content: end
  align-items: center
  column-gap: 30px
</style>
