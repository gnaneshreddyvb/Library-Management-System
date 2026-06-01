import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    error: null,
    message: null,
    isAuthenticated: false,
  },
  reducers: {
    registerRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    registerSuccess(state, action) {
      state.loading = false;
      state.message = action.payload.message;
    },
    registerFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
      state.message = null;
    },
    OtpVerificationRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    OtpVerificationSuccess(state, action) {
      state.loading = false;
      state.message = action.payload.message;
      state.isAuthenticated = true;
      state.user = action.payload.user;
    },
    OtpVerificationFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
      state.message = null;
    },
    loginRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    loginSuccess(state, action) {
      state.loading = false;
      state.message = action.payload.message;
      state.isAuthenticated = true;
      state.user = action.payload.user;
    },
    loginFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
      state.message = null;
    },
    logoutRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    logoutSuccess(state, action) {
      state.loading = false;
      state.message = action.payload.message;
      state.isAuthenticated = false;
      state.user = null;
    },
    logoutFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
      state.message = null;
    },
    getUserRequest(state){
        state.loading = true;
        state.error = null;
        state.message = null;
    },
    getUserSuccess(state, action){
        state.loading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;   
    },
    getUserFailed(state){
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
    },
    forgotPasswordRequest(state){
        state.loading = true;
        state.error = null;
        state.message = null;
    },
    forgotPasswordSuccess(state, action){
        state.loading = false;
        state.message = action.payload;
    },
    forgotPasswordFailed(state, action){
        state.loading = false;
        state.error = action.payload;
        state.message = null;
    },
     resetPasswordRequest(state){
        state.loading = true;
        state.error = null;
        state.message = null;
    },
    resetPasswordSuccess(state, action){
        state.loading = false;
        state.message = action.payload;
        state.user = action.payload.user;
        state.isAuthenticated = true;
    },
    resetPasswordFailed(state, action){
        state.loading = false;
        state.error = action.payload;
    },
    updatePasswordRequest(state){
        state.loading = true;
        state.error = null;
        state.message = null;
    },
    updatePasswordSuccess(state, action){
        state.loading = false;
        state.message = action.payload;
    },
    updatePasswordFailed(state, action){
        state.loading = false;
        state.error = action.payload;
    },
   


    resetAuthSlice(state){
    // state.user = null;
    state.loading = false;
    state.error = null;
    state.message = null;
    // state.isAuthenticated = false;
}

  },
});

export const resetAuthSlice = () => (dispatch) => {
  dispatch(authSlice.actions.resetAuthSlice());
};

export const register = (data) => async (dispatch) => {
  dispatch(authSlice.actions.registerRequest());
  await axios
    .post("/api/v1/auth/register", data, {
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    })
    .then((res) => {
      dispatch(authSlice.actions.registerSuccess(res.data));
    })
    .catch((err) => {
      dispatch(authSlice.actions.registerFailed(err.response.data.message));
    });
};
export const otpVerification = (email, otp) => async (dispatch) => {
  dispatch(authSlice.actions.OtpVerificationRequest());
  await axios
    .post(
      "/api/v1/auth/verify-otp",
      { email, otp },
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
    .then((res) => {
      dispatch(authSlice.actions.OtpVerificationSuccess(res.data));
    })
    .catch((err) => {
      dispatch(
        authSlice.actions.OtpVerificationFailed(err.response.data.message),
      );
    });
};

export const login = (email, password) => async (dispatch) => {
  dispatch(authSlice.actions.loginRequest());
  await axios
    .post(
      "/api/v1/auth/login",
      { email, password },
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
    .then((res) => {
      dispatch(authSlice.actions.loginSuccess(res.data));
    })
    .catch((err) => {
      dispatch(
        authSlice.actions.loginFailed(err.response.data.message),
      );
    });
};

export const logout = () => async (dispatch) => {
  dispatch(authSlice.actions.logoutRequest());
  await axios
    .get(
      "/api/v1/auth/logout",
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
    .then((res) => {
      dispatch(authSlice.actions.logoutSuccess(res.data));
      dispatch(authSlice.actions.resetAuthSlice());
    })
    .catch((err) => {
      dispatch(
        authSlice.actions.logoutFailed(err.response.data.message),
      );
    });
};

export const getUser = () => async (dispatch) => {
  dispatch(authSlice.actions.getUserRequest());
  await axios
    .get(
      "/api/v1/auth/me",
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
    .then((res) => {
      dispatch(authSlice.actions.getUserSuccess(res.data));
    })
    .catch(() => {
      dispatch(
        authSlice.actions.getUserFailed(),
      );
    });
};

export const forgotPassword = (email) => async (dispatch) => {
  dispatch(authSlice.actions.forgotPasswordRequest());
  await axios
    .post(
      "/api/v1/auth/forgot/password",
      { email },
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
    .then((res) => {
      dispatch(authSlice.actions.forgotPasswordSuccess(res.data.message));
    })
    .catch((err) => {
      dispatch(
        authSlice.actions.forgotPasswordFailed(err.response.data.message),
      );
    });
};
export const resetPassword = (data , token) => async (dispatch) => {
  dispatch(authSlice.actions.resetPasswordRequest());
  await axios
    .put(
        `/api/v1/auth/password/reset/${token}`,
        data,

      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
    .then((res) => {
      dispatch(authSlice.actions.resetPasswordSuccess(res.data.message));
    })
    .catch((err) => {
      dispatch(
        authSlice.actions.resetPasswordFailed(err.response.data.message),
      );
    });
};

export const updatePassword = (data) => async (dispatch) => {
  dispatch(authSlice.actions.updatePasswordRequest());
  await axios
    .put(
        "/api/v1/auth/password/update",
        data,

      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
    .then((res) => {
      dispatch(authSlice.actions.updatePasswordSuccess(res.data.message));
    })
    .catch((err) => {
      dispatch(
        authSlice.actions.updatePasswordFailed(err.response.data.message),
      );
    });
};





export const { loginSuccess, logoutSuccess } = authSlice.actions;
export default authSlice.reducer;
