<template>
  <section>
    <div class="authentication">
      <!-- login -->
      <keep-alive>
        <AuthenticationLogin v-if="isLoginVisible" />
      </keep-alive>

      <!-- signup -->
      <keep-alive>
        <AuthenticationSignup v-if="!isLoginVisible" />
      </keep-alive>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import AuthenticationLogin from "./AuthenticationLogin.vue";
import AuthenticationSignup from "./AuthenticationSignup.vue";

@Component({
  name: "AuthenticationForm",
  components: {
    AuthenticationLogin,
    AuthenticationSignup,
  },
})
export default class AuthenticationForm extends Vue {
  get isLoginVisible(): boolean {
    return this.$store.getters.getIsLoginFormVisible;
  }
}
</script>

<style lang="sass" scoped></style>
