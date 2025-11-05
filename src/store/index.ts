import Vue from "vue";
import Vuex from "vuex";

import { IStore } from "@/types/store.type";

Vue.use(Vuex);

export default new Vuex.Store<IStore>({
  // STATE
  state() {
    return {
      isSidebarVisible: true,
      isDarkTheme: false,
      isAuthed: false,
      isLoggedIn: false,
      isLoginFormVisible: true,
      FACode: 123456,
      notifications: [
        {
          id: 1,
          title: "Обновлен профиль пользователя",
          subtitle: "Иван Петров",
          status: "Information",
          time: "5 минут назад",
        },
        {
          id: 2,
          title: "Добавлен новый сотрудник",
          subtitle: "Система",
          status: "Success",
          time: "1 час назад",
        },
        {
          id: 3,
          title: "Обновлены данные аналитики",
          subtitle: "Система",
          status: "Information",
          time: "2 часа назад",
        },
        {
          id: 4,
          title: "Выполнен экспорт данных",
          subtitle: "Анна Смирнова",
          status: "Success",
          time: "3 часа назад",
        },
      ],
      profileStats: [
        {
          statName: "daysInSystem",
          statNumber: 23,
          sign: "",
        },
        {
          statName: "entersToSystem",
          statNumber: 47,
          sign: "",
        },
        {
          statName: "profileUpdates",
          statNumber: 12,
          sign: "",
        },
        {
          statName: "activity",
          statNumber: 89,
          sign: "%",
        },
      ],
      userProfile: {
        fullName: "",
        birthday: "",
        email: "",
        role: "",
        imageUrl:
          "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
      },
      workers: [
        {
          id: 1,
          name: "Артур Пирожков",
          email: "artur@gmail.com",
          role: "Senior Developer",
          department: "IT",
          salary: 140000,
          employmentDate: "2025-09-11",
          status: "active",
        },
        {
          id: 2,
          name: "Мария Шарапова",
          email: "marya@gmail.com",
          role: "Project Manager",
          department: "Management",
          salary: 95000,
          employmentDate: "2021-06-10",
          status: "active",
        },
        {
          id: 3,
          name: "Дмитрий Медведев",
          email: "dmitry@gmail.com",
          role: "UX/UI Designer",
          department: "Design",
          salary: 75000,
          employmentDate: "2023-03-23",
          status: "active",
        },
        {
          id: 4,
          name: "Ксения Собчак",
          email: "kseniya@gmail.com",
          role: "Marketing Specialist",
          department: "Marketing",
          salary: 65000,
          employmentDate: "2022-09-05",
          status: "not active",
        },
        {
          id: 5,
          name: "Иван Грозный",
          email: "ivan@gmail.com",
          role: "Middle Developer",
          department: "IT",
          salary: 300000,
          employmentDate: "2020-03-14",
          status: "not active",
        },
        {
          id: 6,
          name: "Екатерина Великая",
          email: "ekaterina@gmail.com",
          role: "Marketing Specialist",
          department: "Marketing",
          salary: 180000,
          employmentDate: "2019-01-16",
          status: "active",
        },
        {
          id: 7,
          name: "Владимир Путин",
          email: "putin@gmail.com",
          role: "Project Manager",
          department: "Management",
          salary: 280000,
          employmentDate: "2019-09-15",
          status: "not active",
        },
        {
          id: 8,
          name: "Лариса Гузеева",
          email: "larisa@gmail.com",
          role: "Marketing Specialist",
          department: "Marketing",
          salary: 190000,
          employmentDate: "2018-09-11",
          status: "not active",
        },
        {
          id: 9,
          name: "Андрей Аршавин",
          email: "arshavin@gmail.com",
          role: "Middle Engineer",
          department: "IT",
          salary: 190000,
          employmentDate: "2022-01-15",
          status: "active",
        },
      ],
      loginData: {
        email: "user@example.com",
        password: "password",
      },
    };
  },
  // GETTERS
  getters: {
    getSidebarVisibility(state) {
      return state.isSidebarVisible;
    },
    getTheme(state) {
      return state.isDarkTheme;
    },
    getNotifications(state) {
      return state.notifications;
    },
    getProfileStats(state) {
      return state.profileStats;
    },
    getUserProfile(state) {
      return state.userProfile;
    },
    getWorkers(state) {
      return state.workers;
    },
    getLoginData(state) {
      return state.loginData;
    },
    getIsAuthed(state) {
      return state.isAuthed;
    },
    getIsLoggedIn(state) {
      return state.isLoggedIn;
    },
    getFACode(state) {
      return state.FACode;
    },
    getIsLoginFormVisible(state) {
      return state.isLoginFormVisible;
    },
  },
  // MUTATIONS
  mutations: {
    toggleSidebarVisibility(state) {
      state.isSidebarVisible = !state.isSidebarVisible;
    },
    toggleTheme(state) {
      state.isDarkTheme = !state.isDarkTheme;
    },
    updateUserProfile(state, payload) {
      state.userProfile = { ...payload };
    },
    updateWorker(state, payload) {
      state.workers = state.workers.map((worker) => {
        if (worker.id === payload.id) {
          return { ...worker, ...payload };
        }
        return worker;
      });
    },
    updateIsLoggedIn(state, payload) {
      state.isLoggedIn = payload.isLoggedIn;
    },
    updateIsAuthed(state, payload) {
      state.isAuthed = payload.isAuthed;
    },
    changeLoginFormVisibility(state, payload) {
      state.isLoginFormVisible = payload.isLoginFormVisible;
    },
    logout(state, payload) {
      state.isAuthed = payload.isAuthed;
    },
  },
  // ACTIONS
  actions: {
    toggleSidebarVisibility(context) {
      context.commit("toggleSidebarVisibility");
    },
    toggleTheme(context) {
      context.commit("toggleTheme");
    },
    updateUserProfile(context, payload) {
      context.commit("updateUserProfile", payload);
    },
    updateWorker(context, payload) {
      context.commit("updateWorker", payload);
    },
    updateIsLoggedIn(context) {
      context.commit("updateIsLoggedIn", { isLoggedIn: true });
    },
    updateIsAuthed(context) {
      context.commit("updateIsAuthed", { isAuthed: true });
    },
    changeLoginFormVisibility(context, payload) {
      context.commit("changeLoginFormVisibility", payload);
    },
    logout(context) {
      context.commit("logout", { isAuthed: false });
    },
  },
  // MODULES
  modules: {},
});
