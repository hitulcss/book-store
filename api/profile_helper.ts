import { platform } from "os";
import axiosInstance from "./api_auth";
import { GET_PROFILE_DATA, POST_LOGIN_DATA, POST_NAME_DATA, POST_OTP_DATA, PUT_UPDATE_PROFILE_DATA } from "./url_helper";

export const postLoginData = async (payload: any) => {
  try {
    const response = await axiosInstance.post(
      `${POST_LOGIN_DATA}`,
      { ...payload, platform: 'publication' }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
    throw error;
  }
};

export const postOtpData = async (payload: any) => {
  try {
    const response = await axiosInstance.post(
      `${POST_OTP_DATA}`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
    throw error;
  }
};

export const postNameData = async (payload: any) => {
  try {
    const response = await axiosInstance.put(
      `${POST_NAME_DATA}`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
    throw error;
  }
};

export const getProfileData = async () => {
  try {
    const response = await axiosInstance.get(
      `${GET_PROFILE_DATA}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
    throw error;
  }
};

export const putProfileUpdateData = async (payload: any) => {
  try {
    const response = await axiosInstance.put(
      `${PUT_UPDATE_PROFILE_DATA}`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
    throw error;
  }
};
