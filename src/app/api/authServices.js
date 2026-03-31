import api from './axios';

export const loginUser = async (email, password) => {
  try {
    const response = await api.post('/auth/token/', { email, password });
    if (response.data.access) {
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);
    }
    return response.data;
  } catch (error) {
    const msg = error.response?.data?.detail || "Check your email and password.";
    throw new Error(msg);
  }
};

export const signupUser = async (email, username, password) => {
  try {
    const response = await api.post('auth/users/', {
      email,
      username,
      password,
    });
    return response.data;
  } catch (error) {
    
    const errorData = error.response?.data;
    throw errorData || new Error("Signup failed. Please try again.");
  }
};

export const getMyProfile = async () => {
  try {
    const response = await api.get('auth/users/me/');
    return response.data; 
  } catch (error) {
    const msg = error.response?.data?.detail || "Could not fetch profile.";
    throw new Error(msg);
  }
};


export const sendOTP = async (email) => {
  try {
    const response = await api.post(
      "auth/password-reset/send-otp/",
      { email }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Something went wrong" };
  }
};



export const verifyOTP = async (email, otp, password) => {
  try {
    const response = await api.post(
      "auth/password-reset/verify-otp/",
      {
        email,
        otp,
        password,
      }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Something went wrong" };
  }
};