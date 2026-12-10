import type { CapacitorConfig } from "@capacitor/cli";
const config: CapacitorConfig = {
  appId: "com.birthdaymagic.app",
  appName: "Birthday Magic",
  webDir: "out",
  bundledWebRuntime: false,
  plugins: {
    LocalNotifications: {
      smallIcon: "ic_stat_icon_config_sample",
      iconColor: "#a78bfa",
      sound: "birthday.wav"
    }
  }
};
export default config;