import { IDashboardNotification } from "./dashboard-notifications.type";
import { ILogin } from "./login.type";
import { IProfileStats } from "./profile-stats.type";
import { IProfileUser } from "./profile-user.type";
import { IWorker } from "./workers.type";

export interface IStore {
  isSidebarVisible: boolean;
  isDarkTheme: boolean;
  notifications: IDashboardNotification[];
  profileStats: IProfileStats[];
  userProfile: IProfileUser;
  workers: IWorker[];
  loginData: ILogin;
  isAuthed: boolean;
  isLoggedIn: boolean;
  FACode: number;
  isLoginFormVisible: boolean;
}
