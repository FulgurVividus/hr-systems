import Vue from "vue";
import Vuetify from "vuetify";
import "vuetify/dist/vuetify.min.css";
import "@mdi/font/css/materialdesignicons.css";

Vue.use(Vuetify);

const options = {
  iconfont: "mdi",

  theme: {
    dark: false,
    options: {
      customProperties: true,
    },

    themes: {
      light: {
        mainBackgroundColor: "#fff",
        mainBorderColor: "#E0E0E0",

        sidebarBackgroundColor: "#F8F8F8",
        sidebarLinkBackgroundColor: "#f0f0f0",
        sidebarLinkTextColor: "#000",

        profileFormButtonSubmitBgColor: "#000",
        profileFormButtonSubmitTxtColor: "#fff",
        profileFormButtonCancelBgColor: "#fff",
        profileFormButtonCancelTxtColor: "#808080",
        profileFormButtonEditPicBgColor: "#000",
        profileFormButtonEditPicTxtColor: "#fff",

        authFormButtonEditPicBgColor: "#000",
        authFormButtonEditPicTxtColor: "#fff",

        authFooterBg: "#F0F0F0",
        authInputBg: "#F3F3F5",
        authInputTxt: "#000",
        authInputPlaceholderTxt: "#717280",

        editWorkerFormBg: "#fff",
      },
      dark: {
        mainBackgroundColor: "#000",
        mainBorderColor: "#303030",

        sidebarBackgroundColor: "#101010",
        sidebarLinkBackgroundColor: "#484848",
        sidebarLinkTextColor: "#fff",

        profileFormButtonSubmitBgColor: "#505050",
        profileFormButtonSubmitTxtColor: "#fff",
        profileFormButtonCancelBgColor: "#303030",
        profileFormButtonCancelTxtColor: "#fff",
        profileFormButtonEditPicBgColor: "#fff",
        profileFormButtonEditPicTxtColor: "#000",

        authFormButtonEditPicBgColor: "#fff",
        authFormButtonEditPicTxtColor: "#000",

        authFooterBg: "#262626",
        authInputBg: "#505050",
        authInputTxt: "#fff",
        authInputPlaceholderTxt: "#DCDCDC",

        editWorkerFormBg: "#fff",
      },
    },
  },
};

export default new Vuetify(options);
