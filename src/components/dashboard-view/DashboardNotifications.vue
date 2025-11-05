<template>
  <section class="notifications">
    <div>
      <h3 class="notifications__title">
        {{ $t("message.dashboardLastActivityTitle") }}
      </h3>
      <p class="notifications__subtitle">
        {{ $t("message.dashboardLastActivitySubtitle") }}
      </p>
    </div>

    <ul class="notifications__list">
      <li
        class="notifications__list--item"
        v-for="notification in allNotifications"
        :key="notification.id"
      >
        <p class="notification__content--left">
          <span class="notification__title">{{ notification.title }}</span>
          <span class="notification__subtitle">{{
            notification.subtitle
          }}</span>
        </p>
        <p class="notification__content--right">
          <span
            class="notification__status"
            :class="[
              { infoStatus: notification.status === 'Information' },
              { successStatus: notification.status === 'Success' },
            ]"
            >{{
              notification.status === "Information"
                ? $t("message.dashboardActivityInformation")
                : ""
            }}
            {{
              notification.status === "Success"
                ? $t("message.dashboardActivitySuccess")
                : ""
            }}
          </span>
          <span class="notification__time">{{ notification.time }}</span>
        </p>
      </li>
    </ul>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { IDashboardNotification } from "@/types/dashboard-notifications.type";

@Component({
  name: "DashboardNotifications",
})
export default class DashboardNotifications extends Vue {
  get allNotifications(): IDashboardNotification[] {
    return this.$store.getters.getNotifications;
  }
}
</script>

<style lang="sass" scoped>
ul
  padding: 0 !important

.notifications
  margin-top: 30px
  border: 1px solid var(--v-mainBorderColor-base)
  border-radius: 15px
  padding: 21px

  .notifications__title
    font-size: 14px
    font-weight: 600

  .notifications__subtitle
    color: #808080
    font-size: 14px
    font-weight: 500

  .notifications__list
    margin-top: 25px
    display: flex
    flex-direction: column
    gap: 10px

    @media (max-width: 500px)
      gap: 15px

    .notifications__list--item
        display: flex
        justify-content: space-between

        @media (max-width: 500px)
          flex-direction: column
          gap: 5px

    .notification__content--left
        display: flex
        flex-direction: column

        .notification__title
            font-size: 12px
            font-weight: 600

        .notification__subtitle
            font-size: 11px
            font-weight: lighter
            color: #717280

    .notification__content--right
        display: flex
        align-items: center
        gap: 5px

        .notification__status
            font-size: 11px

        .notification__time
            font-size: 11px
            font-weight: lighter
            color: #717280

.infoStatus
    background-color: #D8D8D8
    padding: 3px 4px
    border-radius: 6px

.successStatus
    color: white
    background-color: black
    padding: 3px 4px
    border-radius: 6px
</style>
