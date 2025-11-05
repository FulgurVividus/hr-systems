<template>
  <section class="analytics">
    <!-- workers per department chart -->
    <v-card class="analytics__card">
      <div>
        <v-card-title class="analytics__title">{{
          $t("message.analyticsEmployeesByDepartmentsTitle")
        }}</v-card-title>
        <v-card-text class="analytics__text">{{
          $t("message.analyticsEmployeesByDepartmentsSubtitle")
        }}</v-card-text>
      </div>

      <BarChart :data="workersNumInDepartments" />
    </v-card>

    <!-- workers average salary chart -->
    <v-card class="analytics__card">
      <div>
        <v-card-title class="analytics__title">{{
          $t("message.analyticsSalaryByDepartmentsTitle")
        }}</v-card-title>
        <v-card-text class="analytics__text">{{
          $t("message.analyticsSalaryByDepartmentsSubtitle")
        }}</v-card-text>
      </div>

      <v-card-text>
        <v-sheet>
          <v-sparkline
            :value="computeWorkersAverageSalary"
            :labels="departmentLabels"
            show-labels
            :color="darkThemeMode ? 'white' : 'black'"
            height="100"
            padding="25"
            stroke-linecap="square"
            line-width="1"
            auto-draw
          >
            <template v-slot:value="item">
              {{ item.value }}
            </template>
          </v-sparkline>
        </v-sheet>
      </v-card-text>
    </v-card>

    <!-- workers status chart -->
    <v-card class="analytics__card">
      <div>
        <v-card-title class="analytics__title">{{
          $t("message.analyticsEmployeesStatusTitle")
        }}</v-card-title>
        <v-card-text class="analytics__text">{{
          $t("message.analyticsEmployeesStatusSubtitle")
        }}</v-card-text>
      </div>

      <PieChart
        :data="computeWorkersStatus"
        :colors="colors"
        :width="300"
        :height="300"
        :area-size="300"
        :animationDuration="1700"
        class="analytics__chart--pie"
        needlegend
      ></PieChart>
    </v-card>

    <!-- employment chart -->
    <v-card class="analytics__card">
      <div>
        <v-card-title class="analytics__title">{{
          $t("message.analyticsEmploymentDynamicsTitle")
        }}</v-card-title>
        <v-card-text class="analytics__text">{{
          $t("message.analyticsEmploymentDynamicsSubtitle")
        }}</v-card-text>
      </div>

      <BarChart :data="computeEmploymentDynamics" />
    </v-card>
  </section>
</template>

<script lang="ts">
import { Vue, Component, Prop } from "vue-property-decorator";
import { IWorker } from "@/types/workers.type";
import { IBarChart } from "@/types/bar-chart.type";
import { IComputeWorkersStatus } from "@/types/compute-workers-status.type";
import PieChart from "../charts/PieChart.vue";
import BarChart from "../charts/BarChart.vue";

@Component({
  name: "Analytics",
  components: {
    PieChart,
    BarChart,
  },
})
export default class Analytics extends Vue {
  get allWorkers(): IWorker[] {
    return this.$store.getters.getWorkers;
  }

  get darkThemeMode(): boolean {
    return this.$vuetify.theme.dark;
  }

  colors: string[] = ["#0077c0", "#50C878"];

  get departmentLabels(): string[] {
    return this.allWorkers.map((worker) => worker.department);
  }

  get employmentDateLabels(): string[] {
    return this.allWorkers.map((worker) => worker.employmentDate);
  }

  // workers in each department (bar chart)
  get workersNumInDepartments(): IBarChart[] {
    const departmentCounts: Record<string, number> = {};

    this.allWorkers.forEach((worker) => {
      if (departmentCounts[worker.department]) {
        departmentCounts[worker.department] += 1;
      } else {
        departmentCounts[worker.department] = 1;
      }
    });

    return Object.entries(departmentCounts).map(
      ([department, numberOfWorkers]) => {
        return {
          name: department,
          value: numberOfWorkers,
        };
      }
    );
  }

  // average salary (spark line chart)
  get computeWorkersAverageSalary(): number[] {
    const departments: Record<string, { totalSalary: number; count: number }> =
      {};
    const averageSalaries: Record<string, number> = {};

    this.allWorkers.forEach((worker) => {
      const dept: string = worker.department;

      if (!departments[dept]) {
        departments[dept] = {
          totalSalary: worker.salary,
          count: 1,
        };
      } else {
        departments[dept].totalSalary += worker.salary;
        departments[dept].count += 1;
      }
    });

    for (const [dept, data] of Object.entries(departments)) {
      averageSalaries[dept] = Math.round(data.totalSalary / data.count);
    }

    return Object.entries(averageSalaries).map(
      ([_, averageSalary]) => averageSalary
    );
  }

  // employment (bar chart)
  get computeEmploymentDynamics(): IBarChart[] {
    const employmentDates: Record<string, number> = {};

    this.allWorkers.forEach((worker) => {
      if (employmentDates[worker.employmentDate]) {
        employmentDates[worker.employmentDate] += 1;
      } else {
        employmentDates[worker.employmentDate] = 1;
      }
    });

    return Object.entries(employmentDates).map(([date, dateCount]) => {
      return {
        name: date,
        value: dateCount,
      };
    });
  }

  // workers' status (pie chart)
  get computeWorkersStatus(): IComputeWorkersStatus[] {
    const totalNumberOfAllWorkers: number = this.allWorkers.length;
    const totalNumberOfActiveWorkers: number = this.allWorkers.filter(
      (worker) => worker.status === "active"
    ).length;
    const totalNumberOfNotActiveWorkers: number = this.allWorkers.filter(
      (worker) => worker.status === "not active"
    ).length;

    return [
      {
        text: this.$t("message.analyticsEmployeesStatusActive") as string,
        dotColor: "#0077c0",
        value: Math.floor(
          (totalNumberOfActiveWorkers * 100) / totalNumberOfAllWorkers
        ),
      },
      {
        text: this.$t("message.analyticsEmployeesStatusInactive") as string,
        dotColor: "#50C878",
        value: Math.floor(
          (totalNumberOfNotActiveWorkers * 100) / totalNumberOfAllWorkers
        ),
      },
    ];
  }
}
</script>

<style lang="sass" scoped>

.analytics
    display: grid
    grid-template-columns: repeat(2, 1fr)
    grid-auto-rows: auto
    gap: 10px
    margin: 30px 0px

    @media (max-width: 1400px)
      grid-template-columns: repeat(1, 1fr)

    .analytics__card
      border-radius: 10px
      width: 100%
      min-width: 0
      display: flex
      flex-direction: column
      justify-content: space-between
      padding: 26px

      .analytics__title, .analytics__text
        padding-left: 0
        padding-top: 0

    .analytics__chart--pie
      padding: 16px
</style>
