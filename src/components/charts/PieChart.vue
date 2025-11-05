<template>
  <div>
    <div class="chart" :style="{ height: this.areaSize + 'px' }">
      <canvas ref="canvas"></canvas>
    </div>
    <div v-if="needlegend">
      <div
        v-for="(bullet, index) in data"
        :key="'bullet-' + index"
        class="d-flex"
      >
        <span
          class="circle mr-2"
          :style="{ backgroundColor: bullet.dotColor }"
        ></span>
        {{ bullet.text }}
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop, Watch } from "vue-property-decorator";
import { BulletPoint } from "@/types/bullet-point.type";

@Component({
  name: "PieChart",
})
export default class PieChart extends Vue {
  @Prop({ type: Array, required: true })
  readonly data!: BulletPoint[];

  @Prop({ type: Array, default: () => [] })
  readonly colors!: string[];

  @Prop({ type: Number, default: 900 })
  readonly animationDuration!: number;

  @Prop({ type: Number, default: 300 })
  readonly width!: number;

  @Prop({ type: Number, default: 300 })
  readonly height!: number;

  @Prop({ type: Boolean, default: false })
  readonly needlegend!: number;

  @Prop({ type: Number, default: 300 })
  readonly areaSize!: number;

  mounted() {
    this.animateChart();
  }

  // function for easing effect (ease-in-out)
  easeInOut(t: number): number {
    let squareAcc = 4 * t * t * t;
    let squareSlow = 1 - Math.pow(-2 * t + 2, 3) / 2;
    return t < 0.5 ? squareAcc : squareSlow;
  }

  // animation method
  animateChart() {
    if (this.data) {
      const canvas = this.$refs.canvas as HTMLCanvasElement;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        console.error("Canvas rendering context not available!");
        return;
      }

      const radius = Math.min(this.width, this.height) / 2;
      const centerX = radius;
      const centerY = radius;
      const total = this.data.reduce((sum, item) => sum + item.value, 0);

      // setting canvas's sizes
      canvas.width = 2 * radius;
      canvas.height = 2 * radius;

      const startTime = performance.now();

      // animation
      const drawFrame = (currentTime: number) => {
        // remaining time
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / this.animationDuration, 1); // limit it to 1 so that the animation does not go beyond the limits
        const easedProgress = this.easeInOut(progress); // apply ease-in-out effect

        ctx.clearRect(0, 0, canvas.width, canvas.height); // cleaning canvas

        let currentStartAngle = 0;

        this.data.forEach((item, index) => {
          const sliceAngle = (item.value / total) * 2 * Math.PI;

          // intermediate corner for animation
          const animatedAngle = sliceAngle * easedProgress;

          // drawing sector
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.arc(
            centerX,
            centerY,
            radius,
            currentStartAngle,
            currentStartAngle + animatedAngle
          );
          ctx.closePath();

          ctx.fillStyle = item.dotColor; //this.colors[index % this.colors.length];
          ctx.fill();

          // adding percentage value

          if (item) {
            // calculating text coordinates
            const midAngle = currentStartAngle + animatedAngle / 2;
            const textX = centerX + (radius / 2) * Math.cos(midAngle);
            const textY = centerY + (radius / 2) * Math.sin(midAngle);
            const percentage = ((item.value / total) * 100).toFixed(0) + "%";

            ctx.fillStyle = "#ffffff";
            ctx.font = "16px Arial";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            // showing text only after animation end
            if (easedProgress === 1 && item.value) {
              ctx.fillText(percentage, textX, textY);
            }
          }
          currentStartAngle += animatedAngle;
        });

        // checking animation before end
        if (easedProgress < 1) {
          requestAnimationFrame(drawFrame);
        }
      };

      requestAnimationFrame(drawFrame);
    }
  }

  @Watch("data")
  watchData() {
    this.animateChart();
  }
}
</script>

<style scoped>
.canvas {
  width: 100%;
  height: 100%;
}

.circle {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  align-self: center;
}

.chart {
  display: grid;
  place-content: center;
}
</style>
