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

    <div class="authentication">
      <AuthenticationForm />
    </div>
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
import AuthenticationForm from "@/components/authentication-view/AuthenticationForm.vue";

@Component({
  name: "AuthenticationView",
  components: {
    AuthenticationForm,
  },
})
export default class AuthenticationView extends Vue {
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
section
  height: 100%
  overflow: hidden

.buttons
  display: flex
  justify-content: end
  align-items: center
  column-gap: 30px

.authentication
  min-height: 100%
  display: flex
  justify-content: center
  align-items: center
</style>
