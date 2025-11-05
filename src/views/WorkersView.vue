<template>
  <section>
    <WorkersHeader />

    <WorkersStatCards />

    <WorkersTable />
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import WorkersStatCards from "@/components/workers-view/WorkersStatCards.vue";
import WorkersHeader from "@/components/workers-view/WorkersHeader.vue";
import WorkersTable from "@/components/workers-view/WorkersTable.vue";

@Component({
  name: "WorkersView",
  components: {
    WorkersStatCards,
    WorkersHeader,
    WorkersTable,
  },
})
export default class WorkersView extends Vue {}
</script>

<style lang="sass" scoped></style>
