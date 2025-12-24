export default {
  expo: {
    name: "wallet",
    slug: "wallet",
    icon: "./assets/images/walletrm.png",

    splash: {
      image: "./assets/images/walletrm.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },

    android: {
      package: "com.dhusyanth.wallet",
      adaptiveIcon: {
        foregroundImage: "./assets/images/walletrm.png",
        backgroundColor: "#ffffff",
      },
    },
    extra: {
      CLERK_PUBLISHABLE_KEY: "pk_test_cG9saXNoZWQtY3Jhd2RhZC0xMy5jbGVyay5hY2NvdW50cy5kZXYk",
      eas: {
        projectId: "2bdf0ccf-35d1-4d56-845d-e162b84fabab",
      },
    },
  },
};
