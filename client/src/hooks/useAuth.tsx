import { useEffect } from "react";
import { api } from "../api/axios";
import { useDispatch } from "react-redux";
import {
  finishLoading,
  loginSuccess,
} from "../redux/slices/authSlice";

export default function useAuth() {
  const dispatch = useDispatch();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await api.get("/auth/me");

        dispatch(loginSuccess(res.data.user));
      } catch {
        dispatch(finishLoading());
      }
    };

    loadUser();
  }, []);
}