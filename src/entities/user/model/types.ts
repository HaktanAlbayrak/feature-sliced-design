export interface User {
  id: string;
  email: string;
}

export interface userState {
  isLoading: boolean;
  user: User | null;
}
