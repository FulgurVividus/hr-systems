<template>
  <section>
    <v-card>
      <v-card-title>{{ $t("message.workersTableTitle") }}</v-card-title>
      <v-card-text>{{ $t("message.workersTableSubtitle") }}</v-card-text>

      <v-card-title>
        <v-text-field
          v-model="search"
          append-icon="mdi-magnify"
          :label="$t('message.workersSearch')"
          single-line
          hide-details
          color="#000"
        ></v-text-field>
      </v-card-title>

      <v-data-table
        :headers="headers"
        :items="pagedItems"
        :search="search"
        :items-per-page="itemsPerPage"
        hide-default-footer
        color="#000"
      >
        <template v-slot:[`item.status`]="{ item }">
          <td>
            <span :class="{ 'black-cell': item.status === 'Активный' }">
              {{ item.status }}
            </span>
          </td>
        </template>
        <template v-slot:[`item.action`]="{ item }">
          <td class="edit-button">
            <v-icon
              medium
              @click="
                showModal = true;
                selectedWorker = item;
                stopScrollGlobally();
              "
            >
              mdi-pencil
            </v-icon>
          </td>
        </template>
      </v-data-table>
      <v-pagination
        :length="totalNumberOfPages"
        v-model="currentPage"
        color="black"
        class="table-pagination"
      ></v-pagination>
    </v-card>

    <EditWorkerDataModal
      :isVisible="showModal"
      @close="showModal = false"
      :worker="selectedWorker"
      @handleEditWorker="handleEditWorker"
    />
  </section>
</template>

<script lang="ts">
import { Vue, Component, Watch } from "vue-property-decorator";
import { IWorker } from "@/types/workers.type";
import { ITableHeaders } from "@/types/table-headers.type";
import { IWorkerModified } from "@/types/worker-modified.type";
import EditWorkerDataModal from "./EditWorkerDataModal.vue";

@Component({
  components: {
    EditWorkerDataModal,
  },
})
export default class WorkersTable extends Vue {
  get allWorkers(): IWorker[] {
    return this.$store.getters.getWorkers;
  }

  get workers(): IWorkerModified[] {
    return this.allWorkers?.map((user) => {
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        salary: user.salary.toLocaleString("ru-RU", {
          style: "currency",
          currency: "RUB",
        }),
        employmentDate: user.employmentDate,
        status: user.status === "active" ? "Активный" : "Неактивный",
      };
    });
  }

  showModal: boolean = false;
  selectedWorker: IWorker | null = null;

  search: string = "";

  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalNumberOfPages: number = 0;

  get pagedItems(): IWorkerModified[] {
    const startIndex: number = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex: number = startIndex + this.itemsPerPage;
    return this.workers.slice(startIndex, endIndex);
  }

  get headers(): ITableHeaders[] {
    return [
      {
        id: 1,
        text: this.$t("message.workersTableHeaderName") as string,
        align: "start",
        filterable: true,
        value: "name",
      },
      {
        id: 2,
        text: this.$t("message.workersTableHeaderEmail") as string,
        value: "email",
      },
      {
        id: 3,
        text: this.$t("message.workersTableHeaderRole") as string,
        value: "role",
      },
      {
        id: 4,
        text: this.$t("message.workersTableHeaderDepartment") as string,
        value: "department",
      },
      {
        id: 5,
        text: this.$t("message.workersTableHeaderSalary") as string,
        value: "salary",
      },
      {
        id: 6,
        text: this.$t("message.workersTableHeaderDate") as string,
        value: "employmentDate",
      },
      {
        id: 7,
        text: this.$t("message.workersTableHeaderStatus") as string,
        value: "status",
      },
      {
        id: 8,
        text: this.$t("message.workersTableHeaderActions") as string,
        value: "action",
        align: "center",
      },
    ];
  }

  @Watch("workers", { immediate: true })
  onWorkersChange(newItems: IWorkerModified[]) {
    this.totalNumberOfPages = Math.ceil(newItems.length / this.itemsPerPage);
  }

  handleEditWorker(data: IWorker) {
    const updateWorkers = this.allWorkers.map((worker) => {
      if (worker.id === data.id) {
        return {
          ...worker,
          ...data,
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          status: data.status?.state ?? data.status,
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          department: data.department?.state ?? data.department,
        };
      }
      return worker;
    });

    this.$emit("updateAllWorkers", updateWorkers);
  }

  stopScrollGlobally(): void {
    document.documentElement.style.overflowY = "hidden";
  }
}
</script>

<style lang="sass" scoped>

.black-cell
    background-color: black
    color: white
    padding: 3px 8px
    border-radius: 10px

.edit-button
    display: flex
    justify-content: center
    align-items: center

.table-pagination
    margin-top: 15px
    padding-bottom: 5px
</style>
