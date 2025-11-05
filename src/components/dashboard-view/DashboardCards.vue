<template>
  <section>
    <ul class="card__ul">
      <li v-for="card in cardsContent" :key="card.title" class="card__li">
        <p class="card__head">
          <span class="card__title--main">{{ card.title }}</span>
          <v-icon>{{ card.icon }}</v-icon>
        </p>

        <p class="card__info">
          <span class="card__info--number">{{ card.data }}</span>
          <span class="card__info--extra">{{ card.extraInfo }}</span>
        </p>
      </li>
    </ul>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { IDashboardCard } from "@/types/dashboard-cards.type";
import { DATE_OPTIONS } from "@/constants/constants";
import { getRandomInRange } from "@/utils/getRandomInRange";

@Component({
  name: "DashboardCards",
})
export default class DashboardCards extends Vue {
  currentTime: string = "";
  intervalId: number | null = null;

  get cardsContent(): IDashboardCard[] {
    return [
      {
        id: 1,
        title: this.$t("message.dashboardCurrentTime") as string,
        data: this.currentTime,
        extraInfo: this.$t("message.dashboardLocationTime") as string,
        icon: "mdi-clock-time-five",
      },
      {
        id: 2,
        title: this.$t("message.dashboardTodayDate") as string,
        data: this.currentDate,
        extraInfo: this.$t("message.dashboardWorkingDay") as string,
        icon: "mdi-calendar-blank-outline",
      },
      {
        id: 3,
        title: this.$t("message.dashboardSystemActivity") as string,
        data: `${this.systemActivity}%`,
        extraInfo: this.$t("message.dashboardServicesWorking") as string,
        icon: "mdi-sine-wave",
      },
      {
        id: 4,
        title: this.$t("message.dashboardPerformance") as string,
        data: `${this.performance}%`,
        extraInfo: this.performanceStatus,
        icon: "mdi-chart-line-variant",
      },
    ];
  }

  get currentDate(): string {
    const now = new Date();
    const year: number = now.getFullYear();
    const month: number = now.getMonth();
    const day: number = now.getDate();

    const formattedDate = new Intl.DateTimeFormat("ru-RU", DATE_OPTIONS).format(
      new Date(year, month, day)
    );

    return formattedDate;
  }

  get systemActivity(): number {
    return getRandomInRange(1, 100);
  }

  get performance(): number {
    return getRandomInRange(1, 100);
  }

  get performanceStatus(): string {
    let status: string = "";

    if (this.performance >= 85) {
      status = this.$t("message.dashboardPerformanceExcellent") as string;
    }
    if (this.performance <= 85 && this.performance >= 65) {
      status = this.$t("message.dashboardPerformanceGood") as string;
    }
    if (this.performance <= 65 && this.performance >= 50) {
      status = this.$t("message.dashboardPerformanceSatisfactory") as string;
    }
    if (this.performance <= 50) {
      status = this.$t("message.dashboardPerformanceBad") as string;
    }

    return status;
  }

  updateTime(): void {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString("uz-UZ", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }

  mounted() {
    this.updateTime();
    this.intervalId = setInterval(this.updateTime, 1000);
  }

  beforeDestroy() {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
    }
  }
}
</script>

<style lang="sass" scoped>
$main-text-color: #B0B0B0

ul
  padding: 0 !important

.card__ul
  margin-top: 30px
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))
  gap: 15px

  .card__li
    border: 1px solid var(--v-mainBorderColor-base)
    padding: 10px 20px
    border-radius: 15px
    display: flex
    flex-direction: column
    gap: 30px

    .card__head
      display: flex
      align-items: center
      justify-content: space-between

    .card__title--main
      font-weight: bold

    .card__info
      display: flex
      flex-direction: column

      .card__info--number
        font-weight: bolder
        font-size: 25px

      .card__info--extra
        color: $main-text-color
</style>
