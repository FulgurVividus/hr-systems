<template>
  <section>
    <form class="edit__modal" @submit.prevent="handleEdit">
      <div>
        <v-text-field
          :label="$t('message.workersFormName')"
          hide-details="auto"
          :value="worker.name"
          color="#000"
          outlined
          readonly
        ></v-text-field>
      </div>

      <div>
        <v-text-field
          :label="$t('message.workersFormEmail')"
          hide-details="auto"
          v-model="formData.email"
          color="#000"
          outlined
          type="email"
          inputmode="email"
        ></v-text-field>
      </div>

      <div>
        <v-text-field
          :label="$t('message.workersFormRole')"
          hide-details="auto"
          v-model="formData.role"
          color="#000"
          outlined
          type="text"
          inputmode="text"
        ></v-text-field>
      </div>

      <div>
        <v-text-field
          :label="$t('message.workersFormSalary')"
          hide-details="auto"
          v-model="formData.salary"
          color="#000"
          outlined
          type="text"
          inputmode="text"
        ></v-text-field>
        <p v-if="!isFormValid" class="edit__message--error">
          {{ $t("message.workersFormSalaryWarningPart1") }}<br />
          {{ $t("message.workersFormSalaryWarningPart2") }}
        </p>
      </div>

      <div>
        <v-text-field
          :label="$t('message.workersFormDate')"
          hide-details="auto"
          v-model="formData.employmentDate"
          color="#000"
          outlined
          type="date"
        ></v-text-field>
      </div>

      <div>
        <v-select
          :items="departmentItems"
          item-text="state"
          :label="$t('message.workersFormDepartment')"
          v-model="formData.department"
          color="#000"
          outlined
          persistent-hint
          return-object
        ></v-select>
      </div>

      <div>
        <v-select
          :items="statusItems"
          :label="$t('message.workersFormStatus')"
          v-model="formData.status"
          color="#000"
          outlined
          persistent-hint
          return-object
        ></v-select>
      </div>

      <div class="edit__buttons">
        <v-btn
          depressed
          type="submit"
          aria-label="Редактировать"
          class="edit__button--edit"
        >
          {{ $t("message.workersButtonEdit") }}
        </v-btn>
        <v-btn
          depressed
          type="reset"
          aria-label="Отменить"
          class="edit__button--cancel"
          @click="closeModal"
        >
          {{ $t("message.workersButtonCancel") }}
        </v-btn>
      </div>
    </form>
  </section>
</template>

<script lang="ts">
import { Vue, Component, Watch, Prop } from "vue-property-decorator";
import { IDepartmentItems } from "@/types/department-items.type";
import { IWorker } from "@/types/workers.type";
import { IHandleEditData } from "@/types/handle-edit-data.type";
import { StatusEnum } from "@/enums/status-enum.enum";

@Component
export default class EditWorkerForm extends Vue {
  @Prop({ type: Object }) worker!: IWorker;
  @Prop({ type: Function }) closeModal!: () => void;

  isFormValid: boolean = true;

  get departmentItems(): IDepartmentItems[] {
    return [
      { state: "IT" },
      { state: "Management" },
      { state: "Design" },
      { state: "Marketing" },
    ];
  }

  get statusItems(): string[] {
    return ["Активный", "Неактивный"];
  }

  formData = {
    email: "",
    role: "",
    department: "",
    salary: "",
    employmentDate: "",
    status: "",
  };

  @Watch("worker", { immediate: true, deep: true })
  onWorkerChange(newWorker: IWorker) {
    if (newWorker) {
      this.formData = {
        email: newWorker.email || "",
        role: newWorker.role || "",
        department: newWorker.department || "",
        salary: newWorker.salary.toString() || "",
        employmentDate: newWorker.employmentDate || "",
        status: newWorker.status || "",
      };
    }
  }

  handleEdit(): void {
    const statuses = {
      Активный: StatusEnum.Активный,
      Неактивный: StatusEnum.Неактивный,
    };

    const salaryCleanedInputValue = this.formData.salary
      .replace("₽", "")
      .replace(/,/g, "")
      .replace(/\s/g, "");
    const numericSalaryCleanedValue = Number(salaryCleanedInputValue) / 100;

    if (
      numericSalaryCleanedValue < 0 ||
      !/^[0-9]+$/.test(salaryCleanedInputValue)
    ) {
      this.isFormValid = false;
      return;
    }

    const payload: IHandleEditData = {
      id: this.worker.id,
      name: this.worker.name,
      email: this.formData.email,
      role: this.formData.role,
      department: this.formData.department,
      salary: numericSalaryCleanedValue,
      employmentDate: this.formData.employmentDate,
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      status: statuses[this.formData.status],
    };

    this.$store.dispatch("updateWorker", payload);
    this.closeModal();
  }
}
</script>

<style lang="sass" scoped>

$button-background-main-color: #C0C0C0

.edit__modal
    min-width: 350px
    padding: 20px
    background-color: white
    border-radius: 20px
    display: flex
    flex-direction: column
    gap: 10px

.edit__message--error
    color: red
    font-size: 13px
    text-wrap: pretty

.edit__buttons
    display: flex
    flex-direction: column
    gap: 5px
    margin-top: 10px

    .edit__button--edit
        color: white
        background-color: black !important
        padding: 2px 5px
        border-radius: 5px

    .edit__button--cancel
        color: white
        background-color: $button-background-main-color !important
        padding: 2px 5px
        border-radius: 5px
</style>
