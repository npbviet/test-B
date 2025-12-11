// /Users/user/Documents/self-training/tool_create_post/facebook-ai-poster/src/app/login/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import styles from "./page.module.scss";
import Card from "@/components/Card/Card";
import Button from "@/components/Button/Button";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const errorParam = searchParams.get("error");
    if (errorParam) {
      const errorMessages: Record<string, string> = {
        access_denied: "Bạn đã từ chối cấp quyền. Vui lòng thử lại.",
        no_code: "Không nhận được mã xác thực từ Facebook.",
        no_page: "Không tìm thấy trang Facebook nào. Vui lòng kiểm tra lại.",
        server_error: "Lỗi server. Vui lòng thử lại sau.",
        missing_app_id: "Thiếu App ID. Vui lòng kiểm tra file .env.local (NEXT_PUBLIC_META_APP_ID).",
        missing_app_secret: "Thiếu App Secret. Vui lòng kiểm tra file .env.local (META_APP_SECRET).",
        no_token: "Không nhận được token từ Facebook.",
      };
      setError(errorMessages[errorParam] || "Đã xảy ra lỗi không xác định.");
    }
  }, [searchParams]);

  const APP_ID = process.env.NEXT_PUBLIC_META_APP_ID;
  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";
  const REDIRECT_URI = encodeURIComponent(
    typeof window !== "undefined"
      ? `${BACKEND_URL}/api/auth`
      : process.env.NEXT_PUBLIC_FACEBOOK_REDIRECT_URI || `${BACKEND_URL}/api/auth`
  );

  const fbLoginUrl = `https://www.facebook.com/v20.0/dialog/oauth?client_id=${APP_ID}&redirect_uri=${REDIRECT_URI}&scope=pages_manage_posts,pages_read_engagement&response_type=code&state=xyz123`;

  const handleLogin = () => {
    setLoading(true);
    window.location.href = fbLoginUrl;
  };

  return (
    <div>
      <h1 className={styles["page__title"]}>Login Page</h1>
      <div className={styles["login__container"]}>
        <Card className={styles["login__card"]}>
          <h2 className={styles["login__title"]}>Facebook AI Autoposter</h2>
          <p className={styles["login__desc"]}>
            Đăng nhập bằng Facebook để cấp quyền đăng bài tự động
          </p>

          {error && <div className={styles["login__error"]}>{error}</div>}

          <Button
            onClick={handleLogin}
            disabled={loading || !APP_ID}
            className={`${styles["login__button"]} ${
              loading ? styles["login__button--loading"] : ""
            }`}
          >
            {loading ? "Đang chuyển hướng..." : "Đăng nhập với Facebook"}
          </Button>

          {!APP_ID && (
            <p className={styles["login__warning"]}>
              ⚠️ Chưa cấu hình NEXT_PUBLIC_META_APP_ID
            </p>
          )}

          <div className={styles["login__footer"]}>
            <p>
              Bằng cách đăng nhập, bạn đồng ý cấp quyền cho ứng dụng quản lý và
              đăng bài lên trang Facebook của bạn.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
