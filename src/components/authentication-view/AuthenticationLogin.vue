<template>
  <section>
    <form class="authentication__form" @submit.prevent="handleSubmitForm">
      <div class="authentication__heading">
        <p class="authentication__title">{{ $t("message.loginTitle") }}</p>
        <p class="authentication__subtitle">
          {{ $t("message.loginSubtitle") }}
        </p>
      </div>

      <div class="authentication__form--main">
        <div class="authentication__input">
          <label for="">{{ $t("message.loginInputEmail") }}</label>
          <input
            type="email"
            inputmode="email"
            placeholder="user@gmail.com"
            v-model="email"
          />
        </div>
        <div class="authentication__input">
          <label for="">{{ $t("message.loginInputPassword") }}</label>
          <input type="password" v-model="password" />
        </div>

        <button type="submit" class="authentication__button--submit">
          {{ $t("message.loginButtonEnter") }}
        </button>
      </div>

      <p class="authentication__options">
        <span class="authentication__option--question">{{
          $t("message.loginQuestion")
        }}</span>
        <button
          class="authentication__option--register"
          type="button"
          @click="changeForm"
        >
          {{ $t("message.loginLink") }}
        </button>
      </p>

      <div class="authentication__footer">
        <p class="authentication__footer--heading">
          {{ $t("message.loginTestTitle") }}
        </p>

        <div class="authentication__footer--info">
          <p>{{ $t("message.loginTestEmail") }}: user@example.com</p>
          <p>{{ $t("message.loginTestPassword") }}: password</p>
          <p>{{ $t("message.loginTest2FACode") }}: 123456</p>
        </div>
      </div>
    </form>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { ILogin } from "@/types/login.type";

@Component({
  name: "AuthenticationLogin",
})
export default class AuthenticationLogin extends Vue {
  email: string = "";
  private password: string = "";

  private get loginData(): ILogin {
    return this.$store.getters.getLoginData;
  }

  handleSubmitForm(): void {
    const { email: emailLoginData, password: passwordLoginData } =
      this.loginData;

    if (this.email !== emailLoginData && this.password !== passwordLoginData) {
      console.log("Incorrect credentials");
      return;
    } else {
      this.$store.dispatch("updateIsLoggedIn", { isLoggedIn: true });
      this.$router.replace("/otp");
    }
  }

  changeForm(): void {
    this.$store.dispatch("changeLoginFormVisibility", {
      isLoginFormVisible: false,
    });
  }
}
</script>

<style lang="sass" scoped>
section
  width: 400px

  @media (max-width: 500px)
    width: 100%

.authentication__form
  width: 100%
  padding: 20px 30px
  border: 1px solid var(--v-mainBorderColor-base)
  border-radius: 10px

  .authentication__heading
    display: flex
    flex-direction: column
    row-gap: 5px

    .authentication__title
      font-weight: bold

    .authentication__subtitle
      color: #717280
      font-size: small

  .authentication__form--main
    margin-top: 25px
    display: flex
    flex-direction: column
    row-gap: 10px

    .authentication__input
      display: flex
      flex-direction: column
      row-gap: 3px

      label
        font-size: small
        font-weight: bold

      input
        font-size: small
        font-weight: lighter
        font-size: 13px
        padding: 3px 7px
        background-color: var(--v-authInputBg-base)
        color: var(--v-authInputTxt-base)
        border: none
        border-radius: 5px

        &:focus
          outline-color: #D8D8D8
          transition: all 0.3s

      input[type="email"]::placeholder
        color: var(--v-authInputPlaceholderTxt-base)

    .authentication__button--submit
      margin-top: 10px
      font-size: small
      border-radius: 5px
      padding-block: 3px
      background-color: var(--v-authFormButtonEditPicBgColor-base)
      color: var(--v-authFormButtonEditPicTxtColor-base)

  .authentication__options
    margin-top: 25px !important
    font-size: small
    display: flex
    justify-content: center
    gap: 5px

    .authentication__option--question
      color: #717280

    .authentication__option--register
      cursor: default

      &:hover
        text-decoration: underline

  .authentication__footer
    margin-top: 25px !important
    display: flex
    flex-direction: column
    row-gap: 5px
    background-color: var(--v-authFooterBg-base)
    border-radius: 10px
    padding: 10px

    .authentication__footer--heading
      color: #717280
      font-size: 12.5px
      font-weight: thin

    .authentication__footer--info
      font-size: 10.5px
      font-weight: thin
</style>
