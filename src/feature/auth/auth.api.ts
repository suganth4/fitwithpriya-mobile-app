import { apiPost } from "@/src/api/axios";
import { LoginUser, RegisterUser, VerifyUser } from "./auth.type";

const authEnpoint = "/api/v1/auth";

const authApi = {
  loginUser: (body: LoginUser) => {
    return apiPost(`${authEnpoint}/login`, body);
  },
  createUser: (body: RegisterUser) => {
    return apiPost(`${authEnpoint}/register`, body);
  },
  verifyEmail: (body: VerifyUser) => {
    return apiPost(`${authEnpoint}/verify-email`, body);
  },
};

export default authApi;
