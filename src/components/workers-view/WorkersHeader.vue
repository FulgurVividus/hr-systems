<template>
  <section>
    <h1 class="workers__title">{{ $t("message.workersTitle") }}</h1>
    <p class="workers__subtitle">
      {{ $t("message.workersSubtitle") }}
    </p>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
  name: "WorkersHeader",
})
export default class WorkersHeader extends Vue {}
</script>

<style lang="sass" scoped>
.workers__title
    font-size: 21px
    font-weight: 500

.workers__subtitle
    color: #808080
    font-size: 14px
    font-weight: 500
</style>
