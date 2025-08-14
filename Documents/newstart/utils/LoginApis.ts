// utils/LoginApis.ts
import { APIRequestContext } from "@playwright/test";
import { otpUser } from "../testData/users";

export default class LoginApis {
  // Request OTP
  async logInUserName(apiContext: APIRequestContext, user: { username: string; password: string }) {
    return apiContext.post(`${process.env.API_BASE_URL}/v1.0/chatbirrapi/cpsauth/otp/request/dashops`, {
      data: { user_name: user.username,
        send_option: "sms"
       },
       headers: {
        otpfor : "login",
        sourceapp:"dashportal",
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    });
  }

  // Login with password + OTP
  async logInUserPassword(apiContext: APIRequestContext, user: { username: string; password: string }, otp: string, token: any) {
    console.log("Logging in with user:", user.username, "and OTP:", otp ,"token:", token);
    
    return apiContext.post(`${process.env.API_BASE_URL}/v1.0/chatbirrapi/cpsauth/otp/confirm/dashops`, {
      data: { otpcode:otp},
      headers: {
        sourceapp: "dashportal",
        otpfor: "login",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
      },
    });

  }
  

  // Get CSRF token
  async logIncsrf(apiContext: APIRequestContext) {
    return apiContext.get(`${process.env.API_BASE_URL}/csrf-token`);
  }

  // Complete credentials login
  async logInCredentials(apiContext: APIRequestContext, token: string, csrf: string) {
    return apiContext.post(`${process.env.API_BASE_URL}/login-credentials`, {
      headers: { "X-CSRF-TOKEN": csrf, Authorization: `Bearer ${token}` },
    });
  }

  // Verify session
  async logInSetion(apiContext: APIRequestContext) {
    return apiContext.get(`${process.env.API_BASE_URL}/session`);
  }
}
