"use client";

import { useState } from "react";
import styles from "./AiImageEditor.module.scss";
import Button from "@/components/Button/Button";
import { FiRefreshCw } from "react-icons/fi";
import TextArea from "@/components/TextArea/TextArea";
import Card from "@/components/Card/Card";

interface AiImageEditorProps {
  imageUrl: string;
  onRetry: () => Promise<void>;
  onInsert: (img: string | null) => void;
  loadingEdit: boolean;
  canEdit: boolean;
}

export default function AiImageEditor({
  imageUrl,
  onRetry,
  onInsert,
  loadingEdit,
  canEdit,
}: AiImageEditorProps) {
  const [editInstruction, setEditInstruction] = useState("");

  const handleRetryClick = () => {
    onRetry();
    if (editInstruction.trim()) {
      setEditInstruction("");
    }
  };

  return (
    <Card className={styles["ai-image-editor"]}>
      <div className={styles["ai-image-editor__header"]}>
        <h2 className={styles["ai-image-editor__title"]}>
          Chỉnh sửa ảnh bằng AI
        </h2>
      </div>
      <div className={styles["ai-image-editor__content-box"]}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Ảnh cần chỉnh sửa"
            className={styles["ai-image-editor__image"]}
          />
        ) : (
          <div className={styles["ai-image-editor__placeholder"]}>
            Chưa có ảnh. Chọn hoặc upload ảnh bên trái.
          </div>
        )}
        <div className={styles["ai-image-editor__instruction-box"]}>
          <label className={styles["ai-image-editor__label"]}>
            Yêu cầu chỉnh sửa/bổ sung
          </label>
          <div className={styles["ai-image-editor__wrapper"]}>
            <TextArea
              className={styles["ai-image-editor__instruction"]}
              value={editInstruction}
              onChange={(e) => setEditInstruction(e.target.value)}
              placeholder="Nhập hướng dẫn chỉnh sửa ảnh..."
            />
          </div>
        </div>

        <div className={styles["ai-image-editor__actions"]}>
          <Button
            onClick={handleRetryClick}
            disabled={loadingEdit || !canEdit}
            variant="secondary"
          >
            <FiRefreshCw /> Retry
          </Button>
          <Button
            onClick={() => onInsert(imageUrl || null)}
            disabled={!imageUrl}
          >
            Insert
          </Button>
        </div>
      </div>
    </Card>
  );
}
