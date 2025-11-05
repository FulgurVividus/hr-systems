<template>
  <ul class="card__ul">
    <li v-for="card in cardsContent" :key="card.title" class="card__li">
      <p class="card__head">
        <span class="card__title--main">{{ card.title }}</span>
        <v-icon>{{ card.icon }}</v-icon>
      </p>

      <p class="card__info">
        <span class="card__info--number">{{ card.totalNumber }}</span>
        <span class="card__info--extra">{{ card.extraInfo }}</span>
      </p>
    </li>
  </ul>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { IWorker } from "@/types/workers.type";
import { ICardContent } from "@/types/card-content.type";

@Component({
  name: "WorkersStatCards",
})
export default class WorkersStatCards extends Vue {
  get allWorkers(): IWorker[] {
    return this.$store.getters.getWorkers;
  }

  get cardsContent(): ICardContent[] {
    return [
      {
        id: 1,
        title: this.$t("message.workersOverall") as string,
        totalNumber: this.computeTotalNumberOfAllWorkers,
        extraInfo: this.$t("message.workersInDataBase") as string,
        icon: "mdi-account-group",
      },
      {
        id: 2,
        title: this.$t("message.workersActive") as string,
        totalNumber: this.computeTotalNumberOfActiveWorkers,
        extraInfo: `${Math.floor(
          (this.computeTotalNumberOfActiveWorkers * 100) /
            this.computeTotalNumberOfAllWorkers
        )}% ${this.$t("message.workersFromTotal") as string}`,
        icon: "mdi-account-group",
      },
      {
        id: 3,
        title: this.$t("message.workersAverageSalary") as string,
        totalNumber: this.computeAverageSalary,
        extraInfo: this.$t("message.workersAcrossAll") as string,
        icon: "mdi-cash-multiple",
      },
      {
        id: 4,
        title: this.$t("message.workersDepartments") as string,
        totalNumber: this.computeTotalNumberOfDepartments,
        extraInfo: this.$t("message.workersDepartmentsDifferent") as string,
        icon: "mdi-account-box-multiple",
      },
    ];
  }

  get computeTotalNumberOfAllWorkers(): number {
    return this.allWorkers.length;
  }

  get computeTotalNumberOfActiveWorkers(): number {
    return this.allWorkers.filter((worker) => worker.status === "active")
      .length;
  }

  get computeAverageSalary(): string {
    return Math.floor(
      this.allWorkers
        .map((worker) => worker.salary)
        .reduce((acc, curr) => acc + curr, 0) /
        this.computeTotalNumberOfAllWorkers
    ).toLocaleString("ru-RU", { style: "currency", currency: "RUB" });
  }

  get computeTotalNumberOfDepartments(): number {
    return new Set([...this.allWorkers.map((worker) => worker.department)])
      .size;
  }
}
</script>

<style lang="sass" scoped>

$main-text-color: #B0B0B0

ul
  padding: 0 !important

.card__ul
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))
  gap: 15px
  margin: 30px 0px

  .card__li
    border: 1px solid var(--v-mainBorderColor-base)
    padding: 20px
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
