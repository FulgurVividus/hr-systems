<template>
  <section>
    <form class="authentication__form" @submit.prevent="handleSubmitForm">
      <div class="authentication__heading">
        <p class="authentication__title">{{ $t("message.signupTitle") }}</p>
        <p class="authentication__subtitle">
          {{ $t("message.signupSubtitle") }}
        </p>
      </div>

      <div class="authentication__form--main">
        <div class="authentication__input">
          <label for="">{{ $t("message.signupInputName") }}</label>
          <input type="text" inputmode="text" v-model="name" />
        </div>
        <div class="authentication__input">
          <label for="">{{ $t("message.signupInputEmail") }}</label>
          <input
            type="email"
            inputmode="email"
            placeholder="user@gmail.com"
            v-model="email"
          />
        </div>
        <div class="authentication__input">
          <label for="">{{ $t("message.signupInputPassword") }}</label>
          <input type="password" v-model="password" />
        </div>
        <div class="authentication__input">
          <label for="">{{ $t("message.signupInputConfirmPassword") }}</label>
          <input type="password" v-model="repeatPassword" />
        </div>

        <button type="submit" class="authentication__button--submit">
          {{ $t("message.signupButtonRegister") }}
        </button>
      </div>

      <p class="authentication__options">
        <span class="authentication__option--question">{{
          $t("message.signupQuestion")
        }}</span>
        <button
          class="authentication__option--register"
          type="button"
          @click="changeForm"
        >
          {{ $t("message.signupLink") }}
        </button>
      </p>
    </form>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
  name: "AuthenticationSignup",
})
export default class AuthenticationSignup extends Vue {
  name: string = "";
  email: string = "";
  private password: string = "";
  private repeatPassword: string = "";

  changeForm(): void {
    this.$store.dispatch("changeLoginFormVisibility", {
      isLoginFormVisible: true,
    });
  }

  handleSubmitForm() {
    const payload = {
      fullName: this.name,
      birthYear: "",
      email: this.email,
      role: "",
      imageUrl:
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
    };

    if (
      !this.name ||
      !this.email ||
      !this.password ||
      !this.repeatPassword ||
      this.password.length < 8 ||
      this.password !== this.repeatPassword
    ) {
      console.log("Incorrect");
      return;
    } else {
      this.$store.dispatch("updateUserProfile", payload);
      this.$store.dispatch("updateIsAuthed", { isAuthed: true });
      this.$router.replace("/dashboard");
    }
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
