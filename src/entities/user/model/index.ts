import { login, logout } from "./thunks";
import { type User } from "./types";
import userReducer from "./userSlice";

export { login, logout, userReducer };
export type { User };
