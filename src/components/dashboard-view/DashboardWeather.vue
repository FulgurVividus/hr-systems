<template>
  <section class="weather">
    <div class="weather__info--heading">
      <h2 class="weather__title">{{ $t("message.dashboardWeatherTitle") }}</h2>
      <p class="weather__city">{{ $t("message.dashboardWeatherLocation") }}</p>
    </div>

    <div class="weather__info--temperature" v-if="!isLoading">
      <span>{{ getWeatherIcon(codes[0]) }}</span>
      <p>
        {{ actualTemperatures }}
      </p>
    </div>

    <div class="weather__info--extra" v-if="!isLoading">
      <span class="weather__humidity"
        >{{ $t("message.dashboardWeatherHumidity") }}:
        <span>{{ humidity[0] }}%</span></span
      >
      <span class="weather__wind"
        >{{ $t("message.dashboardWeatherWind") }}:
        <span
          >{{ windSpeed[0] }} {{ $t("message.dashboardWeatherSpeed") }}</span
        ></span
      >
    </div>

    <div class="weather__update" v-if="!isLoading">
      <span
        >{{ $t("message.dashboardWeatherUpdate") }}:
        {{ lastWeatherUpdate }}</span
      >
    </div>

    <div v-else>
      <p>{{ $t("message.dashboardWeatherLoading") }}</p>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import axios from "axios";
import { lastTimeUpdate } from "@/utils/lastTimeUpdate";

@Component({
  name: "DashboardWeather",
})
export default class DashboardWeather extends Vue {
  maxTemps: number[] = [];
  minTemps: number[] = [];
  dates: string[] = [];
  windSpeed: number[] = [];
  codes: number[] = [];
  humidity: number[] = [];

  isLoading: boolean = false;

  get lastWeatherUpdate(): string {
    const time = lastTimeUpdate();
    return time;
  }

  get actualTemperatures(): string {
    return `${Math.floor(this.minTemps[0])}°C — ${Math.ceil(
      this.maxTemps[0]
    )}°C`;
  }

  getWeatherIcon(wCode: number): string | undefined {
    const icons = new Map([
      [[0], "☀️"],
      [[1], "🌤"],
      [[2], "⛅️"],
      [[3], "☁️"],
      [[45, 48], "🌫"],
      [[51, 56, 61, 66, 80], "🌦"],
      [[53, 55, 63, 65, 57, 67, 81, 82], "🌧"],
      [[71, 73, 75, 77, 85, 86], "🌨"],
      [[95], "🌩"],
      [[96, 99], "⛈"],
    ]);

    const arr = [...icons.keys()].find((key) => key.includes(wCode));
    if (!arr) return "NOT FOUND";
    return icons.get(arr);
  }

  async weather(): Promise<object | undefined> {
    this.isLoading = true;

    try {
      // location
      const geoRes = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=tashkent`
      );

      if (!geoRes.data.results) {
        throw new Error("Location not found");
      }

      const { latitude, longitude, timezone } = geoRes.data.results.at(0);

      // weather
      const weatherRes = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&timezone=${timezone}&daily=weathercode,temperature_2m_max,temperature_2m_min,wind_speed_10m_max,relative_humidity_2m_mean`
      );

      const {
        temperature_2m_max: max,
        temperature_2m_min: min,
        time: dates,
        weathercode: codes,
        wind_speed_10m_max: windSpeed,
        relative_humidity_2m_mean: humidity,
      } = weatherRes.data.daily;

      this.maxTemps = max;
      this.minTemps = min;
      this.dates = dates;
      this.codes = codes;
      this.windSpeed = windSpeed;
      this.humidity = humidity;

      return { max, min, dates, codes, windSpeed, humidity };
    } catch (error: any) {
      console.log(error.message);
    } finally {
      this.isLoading = false;
    }
  }

  async mounted() {
    await this.weather();
  }
}
</script>

<style lang="sass" scoped>
.weather
  border: 1px solid var(--v-mainBorderColor-base)
  border-radius: 15px
  padding: 21px
  display: flex
  flex-direction: column
  gap: 20px
  width: 100%

  .weather__info--heading

    .weather__title
      font-size: 14px

    .weather__city
      font-size: 14px
      color: #B0B0B0

  .weather__info--temperature
    display: flex
    gap: 15px

    span
      font-size: 28px
      user-select: none

    p
      font-size: 21px
      font-weight: bold

  .weather__info--extra
    display: flex
    align-items: center
    gap: 200px

    @media (max-width: 500px)
      gap: 100px

    .weather__wind, .weather__humidity
      color: #717182
      font-size: 12px
      font-weight: lighter

  .weather__update
    color: #717182
    font-size: 11px
    font-weight: lighter
</style>
