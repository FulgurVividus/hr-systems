<template>
  <section>
    <ProfileHeader />

    <ProfileSettings />

    <ProfileStats />
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import ProfileHeader from "@/components/profile-view/ProfileHeader.vue";
import ProfileSettings from "@/components/profile-view/ProfileSettings.vue";
import ProfileStats from "@/components/profile-view/ProfileStats.vue";

@Component({
  name: "ProfileView",
  components: {
    ProfileHeader,
    ProfileSettings,
    ProfileStats,
  },
})
export default class ProfileView extends Vue {}
</script>

<style lang="sass" scoped></style>
