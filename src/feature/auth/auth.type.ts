export interface RegisterUser {
  fullName: string;
  phone: string;
  email: string;
  password: string;
}

export interface LoginUser {
  email: string;
  password: string;
}

export interface VerifyUser {
  token: string;
}
