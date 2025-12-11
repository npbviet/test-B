"use client";

import TextArea from "@/components/TextArea/TextArea";
import styles from "./FinalPost.module.scss";
import Button from "@/components/Button/Button";
import { RiImageAddLine } from "react-icons/ri";
import { BsEmojiWink } from "react-icons/bs";

export default function PostEditor({
  finalContent,
  finalImage,
  loadingPublish,
  onSetFinalContent,
  onPublish,
}: {
  finalContent: string;
  finalImage?: string | null;
  loadingPublish: boolean;
  onSetFinalContent: (v: string) => void;
  onPublish: (photoId?: string) => void;
}) {
  // Hàm xử lý upload file (cần được implement logic thực tế)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      console.log("Files uploaded:", files);
    }
  };

  return (
    <div className={styles["final-post"]}>
      <div className={styles["final-post__header"]}>
        <h2 className={styles["final-post__title"]}>Nội dung sẽ đăng</h2>
      </div>

      <div className={styles["final-post__wrapper"]}>
        <TextArea
          placeholder="Nội dung cuối cùng sẽ đăng lên fanpage..."
          value={finalContent}
          onChange={(e) => onSetFinalContent(e.target.value)}
          className={styles["final-post__textarea"]}
          disabled={loadingPublish}
        />
        {finalImage && (
          <div
            style={{
              marginTop: 12,
              border: "1px solid #e0e0e0",
              borderRadius: 8,
              padding: 8,
            }}
          >
            <div style={{ fontSize: 12, color: "#555", marginBottom: 6 }}>
              Ảnh đã chèn
            </div>
            <img
              src={finalImage}
              alt="Ảnh cuối cùng"
              style={{ width: "100%", borderRadius: 6, objectFit: "cover" }}
            />
          </div>
        )}

        <div className={styles["final-post__upload-container"]}>
          <input
            type="file"
            id="file-upload"
            multiple 
            accept="image/*,video/*"
            onChange={handleFileUpload}
            className={styles["final-post__file-input"]}
            disabled={loadingPublish}
          />
          <label
            htmlFor="file-upload"
            className={styles["final-post__upload-label"]}
          >
            <span className={styles["final-post__upload-icon"]}>
              <RiImageAddLine />
            </span>
            <span className={styles["final-post__upload-text"]}>
              Kéo & thả <br /> hoặc
            </span>
            <span className={styles["final-post__upload-link"]}>
              **chọn file**
            </span>
          </label>
        </div>
        <div className={styles["final-post__toolbar"]}>
          <Button
            variant="ghost"
            onClick={() => console.log("Mở bảng chọn icon")}
            className={styles["final-post__toolbar-btn"]}
            aria-label="Thêm biểu tượng cảm xúc"
            disabled={loadingPublish}
          >
            {/* Sử dụng emoji hoặc Icon component nếu có */}
            <span className={styles["final-post__icon-btn"]}>
              <BsEmojiWink />
            </span>
          </Button>

          {/* Nút Import Hashtag (Giả lập nút "#") */}
          <Button
            variant="ghost"
            onClick={() => console.log("Thêm Hashtag")}
            className={styles["final-post__toolbar-btn"]}
            aria-label="Thêm hashtag"
            disabled={loadingPublish}
          >
            {/* Sử dụng ký tự # hoặc Icon component nếu có */}
            <span className={styles["final-post__icon-btn"]}>#</span>
          </Button>
        </div>
      </div>

      <div className={styles["final-post__actions"]}>
        <Button
          type="button"
          onClick={() => onPublish()}
          disabled={loadingPublish || !finalContent.trim()}
          className={styles["final-post__publish-btn"]}
        >
          {loadingPublish ? "Đang đăng lên Facebook..." : "Tạo (Đăng)"}
        </Button>
      </div>
    </div>
  );
}
