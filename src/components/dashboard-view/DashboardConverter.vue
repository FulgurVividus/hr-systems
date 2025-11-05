<template>
  <section class="converter">
    <div class="converter__info--heading">
      <h2 class="converter__title">
        $ {{ $t("message.dashboardConverterTitle") }}
      </h2>
      <p class="converter__subtitle">
        {{ $t("message.dashboardConverterSubtitle") }}
      </p>
    </div>

    <article class="converter__inputs">
      <div class="converter__input converter__input--usd">
        <label for="dollar">{{ $t("message.dashboardCurrencyDollar") }}</label>
        <input
          type="number"
          inputmode="numeric"
          min="1"
          name="dollar"
          v-model="dollarValue"
          @change="calcDollarToOther"
        />
      </div>
      <div class="converter__input converter__input--rub">
        <label for="ruble">{{ $t("message.dashboardCurrencyRuble") }}</label>
        <input
          type="number"
          inputmode="numeric"
          min="1"
          name="ruble"
          v-model="rubleValue"
          @change="calcRubleToOther"
        />
      </div>
      <div class="converter__input converter__input--uzs">
        <label for="som">{{ $t("message.dashboardCurrencySom") }}</label>
        <input
          type="number"
          inputmode="numeric"
          min="1"
          name="som"
          v-model="somValue"
          @change="calcSomToOther"
        />
      </div>
    </article>

    <div class="converter__info--extra">
      <p>* {{ $t("message.dashboardConverterInfo") }}</p>
      <p>
        {{ $t("message.dashboardConverterUpdate") }}: {{ lastCurrencyUpdate }}
      </p>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { lastTimeUpdate } from "@/utils/lastTimeUpdate";
import axios from "axios";

@Component({
  name: "DashboardConverter",
})
export default class DashboardConverter extends Vue {
  dollarValue: number | null = null;
  rubleValue: number | null = null;
  somValue: number | null = null;

  dollarToRub: number = 0;
  dollarToSom: number = 0;
  rubToDollar: number = 0;
  rubToSom: number = 0;
  somToDollar: number = 0;
  somToRub: number = 0;

  get lastCurrencyUpdate(): string {
    const time = lastTimeUpdate();
    return time;
  }

  calcDollarToOther(): void | string {
    if (!this.dollarValue) {
      this.rubleValue = null;
      this.somValue = null;
      return "Value cannot be null";
    }

    this.rubleValue = +(this.dollarValue * this.dollarToRub).toFixed(2);
    this.somValue = +(this.dollarValue * this.dollarToSom).toFixed(2);
  }

  calcRubleToOther(): void | string {
    if (!this.rubleValue) {
      this.dollarValue = null;
      this.somValue = null;
      return "Value cannot be null";
    }

    this.dollarValue = +(this.rubleValue * this.rubToDollar).toFixed(2);
    this.somValue = +(this.rubleValue * this.rubToSom).toFixed(2);
  }

  calcSomToOther(): void | string {
    if (!this.somValue) {
      this.dollarValue = null;
      this.rubleValue = null;
      return "Value cannot be null";
    }

    this.dollarValue = +(this.somValue * this.somToDollar).toFixed(2);
    this.rubleValue = +(this.somValue * this.somToRub).toFixed(2);
  }

  async currencies() {
    try {
      // Dollar to ruble and som
      const dollarRubExchangeRate = await axios.get(
        `https://v6.exchangerate-api.com/v6/${process.env.VUE_APP_EXCHANGE_RATE_API_KEY}/pair/USD/RUB`
      );
      const dollarSomExchangeRate = await axios.get(
        `https://v6.exchangerate-api.com/v6/${process.env.VUE_APP_EXCHANGE_RATE_API_KEY}/pair/USD/UZS`
      );

      // Ruble to dollar and som
      const rubDollarExchangeRate = await axios.get(
        `https://v6.exchangerate-api.com/v6/${process.env.VUE_APP_EXCHANGE_RATE_API_KEY}/pair/RUB/USD`
      );
      const rubSomExchangeRate = await axios.get(
        `https://v6.exchangerate-api.com/v6/${process.env.VUE_APP_EXCHANGE_RATE_API_KEY}/pair/RUB/UZS`
      );

      // Som to dollar and ruble
      const somDollarExchangeRate = await axios.get(
        `https://v6.exchangerate-api.com/v6/${process.env.VUE_APP_EXCHANGE_RATE_API_KEY}/pair/UZS/USD`
      );
      const somRubExchangeRate = await axios.get(
        `https://v6.exchangerate-api.com/v6/${process.env.VUE_APP_EXCHANGE_RATE_API_KEY}/pair/UZS/RUB`
      );

      // Dollar to ruble and som
      const dollarToRub = dollarRubExchangeRate.data.conversion_rate;
      const dollarToSom = dollarSomExchangeRate.data.conversion_rate;

      // Ruble to dollar and som
      const rubToDollar = rubDollarExchangeRate.data.conversion_rate;
      const rubToSom = rubSomExchangeRate.data.conversion_rate;

      // Som to dollar and ruble
      const somToDollar = somDollarExchangeRate.data.conversion_rate;
      const somToRub = somRubExchangeRate.data.conversion_rate;

      this.dollarToRub = dollarToRub;
      this.dollarToSom = dollarToSom;
      this.rubToDollar = rubToDollar;
      this.rubToSom = rubToSom;
      this.somToDollar = somToDollar;
      this.somToRub = somToRub;

      return {
        dollarToRub,
        dollarToSom,
        rubToDollar,
        rubToSom,
        somToDollar,
        somToRub,
      };
    } catch (error: any) {
      console.log(error.message);
    }
  }

  async mounted() {
    await this.currencies();
  }
}
</script>

<style lang="sass" scoped>
$main-color: #D8D8D8

input:focus
  outline-color: $main-color
  transition: all 0.3s

input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button
  -webkit-appearance: none
  -webkit-appearance: none
  margin: 0

input[type="number"]
  -moz-appearance: textfield

.converter
  border: 1px solid var(--v-mainBorderColor-base)
  border-radius: 15px
  padding: 21px 21px 100px 21px
  display: flex
  flex-direction: column
  gap: 20px

  .converter__info--heading

    .converter__title
      font-size: 14px

    .converter__subtitle
      font-size: 14px
      color: #B0B0B0

  .converter__inputs
    display: flex
    align-items: center
    flex-wrap: wrap
    justify-content: space-between

    .converter__input
      display: flex
      flex-direction: column
      gap: 4px

      input
        background-color: #F3F3F5
        border-radius: 4px
        min-width: 150px
        font-weight: lighter
        padding: 3px 10px

      label
        font-size: 13px
        font-weight: 600

  .converter__info--extra
    color: #717182
    font-size: 11px
    font-weight: lighter
</style>
