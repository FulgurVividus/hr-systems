<template>
  <section class="settings">
    <article class="settings__photo">
      <div class="settings__photo--heading">
        <p>{{ $t("message.profileAvatarTitle") }}</p>
        <p>{{ $t("message.profileAvatarSubtitle") }}</p>
      </div>

      <!-- image upload -->
      <div class="settings__photo--image">
        <div class="card">
          <img :src="profileImageUrl" alt="Profile Image" />
          <label for="input-label">{{
            $t("message.profileChangeAvatar")
          }}</label>
          <input
            type="file"
            accept="images/jpeg, images/png, images/jpg, images/webp"
            id="input-label"
            ref="inputFile"
            @change="inputFileChange"
            form="profile-form"
            :disabled="isSubmitting"
          />
        </div>
      </div>
    </article>

    <!-- profile form -->
    <article class="settings__info">
      <div class="settings__info--heading">
        <p>{{ $t("message.profileFormTitle") }}</p>
        <p>{{ $t("message.profileFormSubtitle") }}</p>
      </div>

      <form
        class="settings__info--form"
        id="profile-form"
        @submit.prevent="handleSubmitForm"
      >
        <div class="settings__info--holder">
          <div>
            <label for="fullName">{{ $t("message.profileFormName") }}</label>
            <input
              type="text"
              id="fullName"
              inputmode="text"
              v-model="fullName"
            />
          </div>
          <div>
            <label for="email">{{ $t("message.profileFormEmail") }}</label>
            <input type="text" id="email" inputmode="email" v-model="email" />
          </div>
        </div>

        <div class="settings__info--holder">
          <div>
            <label for="birthYear">{{ $t("message.profileFormBirth") }}</label>
            <input type="date" id="birthYear" v-model="birthday" />
          </div>
          <div>
            <label for="role">{{ $t("message.profileFormRole") }}</label>
            <input
              type="text"
              id="role"
              inputmode="text"
              v-model="role"
              disabled
            />
            <p>{{ $t("message.profileFormRoleWarning") }}</p>
          </div>
        </div>

        <p v-if="isEditing" class="settings__message--warning">
          {{ $t("message.profileFormSaveWarning") }}
        </p>

        <div class="settings__buttons">
          <button
            type="submit"
            class="settings__button settings__button--submit"
            :disabled="!isEditing"
            :class="[{ disabled: !isEditing }]"
          >
            {{
              isSubmitting
                ? $t("message.profileFormButtonSaving")
                : $t("message.profileFormButtonSave")
            }}
          </button>
          <button
            type="button"
            class="settings__button settings__button--cancel"
            @click="handleResetForm"
          >
            {{ $t("message.profileFormButtonCancel") }}
          </button>
        </div>
      </form>
    </article>
  </section>
</template>

<script lang="ts">
import { Component, Ref, Vue } from "vue-property-decorator";
import { IProfileUser } from "@/types/profile-user.type";

@Component({
  name: "ProfileSettings",
})
export default class ProfileSettings extends Vue {
  @Ref("inputFile") readonly inputFile!: HTMLInputElement;

  isSubmitting: boolean = false;

  fullName: string = this.userProfileData.fullName;
  email: string = this.userProfileData.email;
  birthday: string = this.userProfileData.birthday || "";
  role: string = this.userProfileData.role;
  profileImageUrl: string = this.userProfileData.imageUrl;

  get userProfileData(): IProfileUser {
    return this.$store.getters.getUserProfile;
  }

  get isEditing(): boolean {
    return (
      this.fullName !== this.userProfileData.fullName ||
      this.email !== this.userProfileData.email ||
      this.birthday !== this.userProfileData.birthday ||
      this.role !== this.userProfileData.role ||
      this.profileImageUrl !== this.userProfileData.imageUrl
    );
  }

  inputFileChange(): void {
    const file = this.inputFile.files?.[0];
    if (file) {
      this.profileImageUrl = URL.createObjectURL(file);
    }
  }

  handleSubmitForm(): void {
    this.isSubmitting = true;

    const payload = {
      fullName: this.fullName,
      email: this.email,
      birthday: this.birthday,
      role: this.role,
      imageUrl: this.profileImageUrl,
    };

    setTimeout(() => {
      this.$store.dispatch("updateUserProfile", payload);
      this.isSubmitting = false;
    }, 1500);
  }

  handleResetForm() {
    this.fullName = this.userProfileData.fullName;
    this.email = this.userProfileData.email;
    this.birthday = this.userProfileData.birthday;
    this.role = this.userProfileData.role;
    this.profileImageUrl = this.userProfileData.imageUrl;
  }
}
</script>

<style lang="sass" scoped>
$main-border-radius: 15px
$main-text-color: #717182

.settings
  margin-top: 30px
  display: grid
  grid-template-columns: 540px 1fr
  gap: 30px

  @media (max-width: 1200px)
    grid-template-columns: repeat(1, 1fr)

  .settings__photo
    border: 1px solid var(--v-mainBorderColor-base)
    border-radius: $main-border-radius
    padding: 21px

    .settings__photo--heading
      p:nth-child(1)
        font-size: 14px
        font-weight: bold

      p:nth-child(2)
        font-size: 14px
        color: $main-text-color

    .settings__photo--image
      margin-top: 30px
      display: flex
      flex-direction: column

      .card
        text-align: center
        color: #333
        margin-bottom: 25px

        img
          width: 150px
          height: 150px
          border-radius: 50%
          margin: 20px auto
          object-fit: cover
          background-position: center

        label
          display: block
          width: 100%
          background-color: var(--v-profileFormButtonEditPicBgColor-base)
          color: var(--v-profileFormButtonEditPicTxtColor-base)
          padding: 3px
          cursor: pointer
          border-radius: 5px

        input
          display: none

  .settings__info
    border: 1px solid var(--v-mainBorderColor-base)
    border-radius: $main-border-radius
    padding: 21px

    .settings__info--heading
      p:nth-child(1)
        font-size: 14px
        font-weight: bold

      p:nth-child(2)
        font-size: 14px
        color: $main-text-color

    .settings__info--form
      margin-top: 30px
      display: flex
      flex-direction: column
      gap: 10px

      .settings__info--holder
        display: flex
        align-items: center
        justify-content: space-between
        flex-wrap: wrap
        width: 100%

        @media (max-width: 576px)
          flex-direction: column

        div
          display: flex
          flex-direction: column
          width: 49%

          @media (max-width: 576px)
            width: 100%

        label
          font-size: 12.5px
          font-weight: bold

        input
          border: none
          border-radius: 5px
          background-color: #F3F3F5
          font-weight: lighter
          padding: 5px 7px
          font-size: 13px

          &:focus
            outline-color: #D8D8D8
            transition: all 0.3s

        p
          font-size: 10.5px
          color: $main-text-color

      .settings__buttons
        margin-top: 30px
        width: 100%
        display: flex
        align-items: center
        gap: 10px

        @media (max-width: 570px)
          flex-direction: column

        .settings__button
          border-radius: 5px
          padding: 3px

        .disabled
          cursor: not-allowed

        .settings__button--submit
          background-color: var(--v-profileFormButtonSubmitBgColor-base)
          color: var(--v-profileFormButtonSubmitTxtColor-base)
          width: 90%

          @media (max-width: 800px)
            width: 100%

        .settings__button--cancel
          background-color: var(--v-profileFormButtonCancelBgColor-base)
          color: var(--v-profileFormButtonCancelTxtColor-base)
          width: 10%
          border: 1px solid var(--v-mainBorderColor-base)

          @media (min-width: 280px) and (max-width: 570px)
            width: 100%

          @media (min-width: 571px) and (max-width: 800px)
            width: 25%

      .settings__message--warning
        margin-top: 20px !important
        font-size: 12.5px
        color: $main-text-color
        border: 1px solid var(--v-mainBorderColor-base)
        border-radius: 5px
        padding: 5px 10px
</style>
