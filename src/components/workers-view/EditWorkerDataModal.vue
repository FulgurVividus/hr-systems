<template>
  <section v-if="isVisible">
    <div class="edit__modal--backdrop" @click.self="closeModal">
      <EditWorkerForm
        :worker="worker"
        :closeModal="closeModal"
        @handleEditWorker="handleEdit"
      />
    </div>
  </section>
</template>

<script lang="ts">
import { Vue, Component, Prop } from "vue-property-decorator";
import { IWorker } from "@/types/workers.type";
import EditWorkerForm from "./EditWorkerForm.vue";

@Component({
  components: {
    EditWorkerForm,
  },
})
export default class EditWorkerDataModal extends Vue {
  @Prop({ type: Boolean, default: false }) isVisible!: boolean;
  @Prop({ type: Object }) worker!: IWorker;

  closeModal(): void {
    this.$emit("close");
    document.documentElement.style.overflowY = "auto";
  }

  handleEdit(data: IWorker): void {
    this.$emit("handleEditWorker", data);
  }
}
</script>

<style lang="sass" scoped>

$input-background-main-color: #F0F0F0
$button-background-main-color: #C0C0C0

section
    overflow-y: hidden

.edit__modal--backdrop
    position: fixed
    top: 0
    left: 0
    width: 100%
    height: 100%
    background-color: rgba(0, 0, 0, 0.5)
    backdrop-filter: blur(5px)
    display: flex
    justify-content: center
    align-items: center
    z-index: 999

.edit__input
    display: flex
    flex-direction: column
    gap: 10px

    label
        font-weight: bold

    input, select
        background-color: $input-background-main-color
        padding: 2px 5px
        border-radius: 5px
        outline: none
</style>
