"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.scss";
import Button from "@/components/Button/Button";
import Alert from "@/components/Alert/Alert";
import Wizard from "./components/Wizard";
import ContentStep from "./components/Step1";
import ImageStep from "./components/Step2";
import PreviewStep from "./components/Step3";
import { checkAuth, logout, resetAuthState } from "@/store/slices/authSlice";
import {
  clearSuccessMessage,
  setLoginSuccessMessage,
  setError,
  resetPostState,
} from "@/store/slices/postSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useRouter } from "next/navigation";

export default function CreatePost() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pageInfo = useAppSelector((state) => state.auth.pageInfo);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const error = useAppSelector((state) => state.post.error);
  const successMessage = useAppSelector((state) => state.post.successMessage);
  const loginSuccessMessage = useAppSelector(
    (state) => state.post.loginSuccessMessage
  );

  useEffect(() => {
    if (!isAuthenticated) {
      dispatch(checkAuth());
    }
  }, [isAuthenticated, dispatch]);

  const steps = [
    {
      id: "content",
      title: "Tạo nội dung",
      component: <ContentStep />,
    },
    {
      id: "image",
      title: "Tạo hình ảnh",
      component: <ImageStep />,
    },
    {
      id: "preview",
      title: "Xem trước & Đăng",
      component: <PreviewStep />,
    },
  ];

  const canGoNext = (step: number) => {
    // Add validation logic here if needed
    return true;
  };

  const handleLogout = async () => {
    await dispatch(logout());
    dispatch(resetAuthState());
    dispatch(resetPostState());
    router.push("/");
  };

  if (!pageInfo) {
    return (
      <div className={styles["create-post__loading"]}>
        <p>Đang kiểm tra đăng nhập...</p>
      </div>
    );
  }

  return (
    <div className={styles["create-post__container"]}>
      <div className={styles["create-post__card"]}>
        <div className={styles["create-post__header"]}>
          <div className={styles["create-post__header-content"]}>
            <h2 className={styles["create-post__header-title"]}>
              Tạo bài đăng bằng AI
            </h2>
            <p className={styles["create-post__header-text"]}>
              Trang của bạn: <strong>{pageInfo.name}</strong>
            </p>
          </div>

          <Button
            onClick={handleLogout}
            className={styles["create-post__logout-btn"]}
          >
            Đăng xuất
          </Button>
        </div>

        {loginSuccessMessage && (
          <Alert
            type="success"
            message={loginSuccessMessage}
            onDismiss={() => dispatch(setLoginSuccessMessage(null))}
          />
        )}

        <Wizard
          steps={steps}
          canGoNext={canGoNext}
        />

        {error && (
          <Alert
            type="danger"
            message={error}
            duration={0}
            onDismiss={() => dispatch(setError(null))}
          />
        )}

        {successMessage && (
          <Alert
            type="success"
            message={successMessage}
            duration={5000}
            onDismiss={() => dispatch(clearSuccessMessage())}
          />
        )}
      </div>
    </div>
  );
}
