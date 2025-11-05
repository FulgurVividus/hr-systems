<template>
  <section>
    <h1 class="profile__title">{{ $t("message.profileTitle") }}</h1>
    <p class="profile__subtitle">
      {{ $t("message.profileSubtitle") }}
    </p>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
  name: "ProfileHeader",
})
export default class ProfileHeader extends Vue {}
</script>

<style lang="sass" scoped>
.profile__title
    font-size: 21px
    font-weight: 500

.profile__subtitle
    color: #808080
    font-size: 14px
    font-weight: 500
</style>
