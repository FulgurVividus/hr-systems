<template>
  <section>
    <!-- main whole bar chart container -->
    <div class="chart">
      <!-- vertical line (y-axis) -->
      <div
        class="chart__line--vertical"
        :style="`backgroundColor: ${linesValuesLabelsColor}`"
      >
        <span class="chart__line--value chart__line--value--base">0</span>
        <span
          v-for="(item, index) in data"
          :key="index"
          class="chart__line--value chart__line--value--dynamic"
          :style="`bottom: ${barHeight[index]}px;`"
        >
          {{ item.value }} -
        </span>
      </div>

      <!-- horizontal line (x-axis) -->
      <div
        class="chart__line--horizontal"
        :style="`backgroundColor: ${linesValuesLabelsColor}`"
      ></div>

      <!-- items -->
      <div
        v-for="(item, index) in data"
        :key="item.name"
        class="chart__item"
        :style="`height: ${barHeight[index]}px; backgroundColor: ${barBackgroundColor}`"
      >
        <span class="chart__label" :style="`color: ${barTextColor}`">
          {{ item.name }}
        </span>
        <span class="chart__value" :style="`color: ${barTextColor}`">
          {{ item.value }}
        </span>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Vue, Component, Prop } from "vue-property-decorator";
import { IBarChart } from "@/types/bar-chart.type";

@Component({
  name: "BarChart",
})
export default class BarChart extends Vue {
  @Prop({ type: Array, required: true }) data!: IBarChart[];
  @Prop({ type: String, default: "black", required: false })
  barBackgroundColor!: string;
  @Prop({ type: String, default: "white", required: false })
  barTextColor!: string;
  @Prop({ type: String, default: "black", required: false })
  linesValuesLabelsColor!: string;

  maxBarHeightInPixels: number = 300;

  get maxDataValue(): number {
    return Math.max(...this.data.map((datum) => datum.value));
  }

  get scaleFactor(): number {
    return this.maxBarHeightInPixels / this.maxDataValue;
  }

  get barHeight(): number[] {
    return this.data.map((datum) => datum.value * this.scaleFactor);
  }
}
</script>

<style lang="sass" scoped>

section
  width: 100%
  height: 100%
  position: relative

.chart
  height: 100%
  padding: 0px 10px
  display: flex
  align-items: flex-end
  justify-content: space-evenly
  gap: 5px
  overflow-x: auto
  scrollbar-width: none

  .chart__line--vertical
    position: absolute
    bottom: 0
    left: 0
    width: 1px
    height: 100%
    display: flex
    flex-direction: column-reverse
    justify-content: space-between

    .chart__line--value
      position: absolute
      right: 3px
      font-weight: thin
      white-space: nowrap
      z-index: 10
      transform: translateY(50%)
      font-size: 11px

    .chart__line--value--base
      bottom: -1px

    .chart__line--value--dynamic

  .chart__line--horizontal
    position: absolute
    bottom: 0
    right: 0
    width: 100%
    height: 1px

  .chart__value
    font-weight: bold
    opacity: 0
    transition: opacity 0.3s ease

  .chart__item:hover .chart__value
    opacity: 1

  .chart__item
    padding: 2px 5px
    min-height: 25px
    min-width: 85px
    display: flex
    flex-direction: column-reverse
    align-items: center
    justify-content: space-between
    animation: bar-appear 1.1s linear forwards

    .chart__label
      text-wrap: pretty

@keyframes bar-appear
  0%
    opacity: 0
  25%
    opacity: 0.25
  50%
    opacity: 0.5
  75%
    opacity: 0.75
  100%
    opacity: 1
</style>
