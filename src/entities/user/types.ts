export interface User {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  username?: string;
  createdAt?: string;
}

export interface UsersListResponse {
  items: User[];
}


