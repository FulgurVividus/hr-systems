<template>
  <section>
    <form class="otp__form" @submit.prevent="handleSubmitForm">
      <div class="otp__heading">
        <p class="otp__title">{{ $t("message.otpTitle") }}</p>
        <p class="otp__subtitle">
          {{ $t("message.optSubtitle") }}
        </p>
      </div>

      <div class="otp__form--main">
        <div class="otp__input">
          <label for="">{{ $t("message.otpInputCode") }}</label>
          <input
            type="number"
            inputmode="numeric"
            placeholder="123456"
            v-model="FACode"
          />
        </div>

        <button type="submit" class="otp__button--submit">
          {{ $t("message.otpButtonConfirm") }}
        </button>
      </div>

      <div class="otp__footer">
        <p class="otp__footer--heading">
          {{ $t("message.otpTestInfo") }}
        </p>
      </div>
    </form>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
  name: "OtpForm",
})
export default class OtpForm extends Vue {
  private FACode: string = "";

  private get FACodeData(): number {
    return this.$store.getters.getFACode;
  }

  handleSubmitForm(): void {
    if (+this.FACode !== this.FACodeData) {
      console.log("Incorrect code");
      return;
    } else {
      this.$store.dispatch("updateIsAuthed", { isAuthed: true });
      this.$router.replace("/dashboard");
    }
  }
}
</script>

<style lang="sass" scoped>
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button
  -webkit-appearance: none
  margin: 0

input[type=number]
  -moz-appearance: textfield

section
  width: 400px

  @media (max-width: 500px)
    width: 100%

.otp__form
  width: 100%
  padding: 20px 30px
  border: 1px solid var(--v-mainBorderColor-base)
  border-radius: 10px

  .otp__heading
    display: flex
    flex-direction: column
    row-gap: 5px

    .otp__title
      font-weight: bold

    .otp__subtitle
      color: #717280
      font-size: small

  .otp__form--main
    margin-top: 25px
    display: flex
    flex-direction: column
    row-gap: 10px

    .otp__input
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
        padding: 7px
        background-color: var(--v-authInputBg-base)
        color: var(--v-authInputTxt-base)
        border: none
        border-radius: 5px
        text-align: center

        &:focus
          outline-color: #D8D8D8
          transition: all 0.3s

      input[type="number"]::placeholder
        color: var(--v-authInputPlaceholderTxt-base)

    .otp__button--submit
      margin-top: 1px
      font-size: small
      border-radius: 5px
      padding-block: 7px
      background-color: var(--v-authFormButtonEditPicBgColor-base)
      color: var(--v-authFormButtonEditPicTxtColor-base)

  .otp__footer
    margin-top: 25px !important
    display: flex
    flex-direction: column
    row-gap: 5px
    background-color: var(--v-authFooterBg-base)
    border-radius: 10px
    padding: 10px

    .otp__footer--heading
      color: #717280
      font-size: 12.5px
      font-weight: thin
</style>
