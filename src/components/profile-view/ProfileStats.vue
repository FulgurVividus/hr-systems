<template>
  <section class="stats">
    <div class="stats__heading">
      <p>{{ $t("message.profileStatsTitle") }}</p>
      <p>{{ $t("message.profileStatsSubtitle") }}</p>
    </div>

    <ul class="stats__list">
      <li
        v-for="stat in allProfileStats"
        :key="stat.statName"
        class="stats__list--item"
      >
        <p>{{ stat.statNumber }}{{ stat.sign }}</p>
        <p>
          {{
            stat.statName === "daysInSystem"
              ? $t("message.profileStatsDays")
              : ""
          }}
        </p>
        <p>
          {{
            stat.statName === "entersToSystem"
              ? $t("message.profileStatsEnters")
              : ""
          }}
        </p>
        <p>
          {{
            stat.statName === "profileUpdates"
              ? $t("message.profileStatsUpdates")
              : ""
          }}
        </p>
        <p>
          {{
            stat.statName === "activity"
              ? $t("message.profileStatsActivity")
              : ""
          }}
        </p>
      </li>
    </ul>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { IProfileStats } from "@/types/profile-stats.type";

@Component({
  name: "ProfileStats",
})
export default class ProfileStats extends Vue {
  get allProfileStats(): IProfileStats {
    return this.$store.getters.getProfileStats;
  }
}
</script>

<style lang="sass" scoped>
.stats
  margin-top: 30px
  border: 1px solid var(--v-mainBorderColor-base)
  border-radius: 15px
  padding: 21px

  .stats__heading
    p:nth-child(1)
      font-size: 14px
      font-weight: bold

    p:nth-child(2)
      font-size: 14px
      color: #717182

  .stats__list
    margin-top: 20px
    display: flex
    flex-wrap: wrap
    align-items: center
    justify-content: space-between
    padding-inline: 100px

    @media (max-width: 1200px)
      padding: 0px
      row-gap: 10px
      flex-direction: column

    .stats__list--item
      display: flex
      flex-direction: column
      align-items: center

      p:nth-child(1)
        font-size: 21px
        font-weight: bold

      p:not(:first-child)
        font-size: 13px
        color: #717182
</style>
