"use client";

import { useState } from "react";
import styles from "./AiSuggestion.module.scss"; // Đảm bảo import đúng
import TextArea from "@/components/TextArea/TextArea";
import Button from "@/components/Button/Button";
import { FiRefreshCw } from "react-icons/fi";

interface AiSuggestionProps {
  aiContent: string;
  handleEdit: (instruction: string) => Promise<void>;
  onRetry: () => Promise<void>;
  loadingEdit: boolean;
  canEdit: boolean;
  setDraftContent: (v: string) => void;
}

export default function AiSuggestion({
  aiContent,
  handleEdit,
  onRetry,
  loadingEdit,
  canEdit,
  setDraftContent,
}: AiSuggestionProps) {
  const [editInstruction, setEditInstruction] = useState("");

  const handleEditClick = () => {
    if (editInstruction.trim()) {
      handleEdit(editInstruction);
      setEditInstruction("");
    }
  };

  const handleInsertClick = () => {
    if (aiContent) {
      setDraftContent(aiContent);
    }
  };

  return (
    <div className={styles["ai-suggestion"]}>
      <div className={styles["ai-suggestion__header"]}>
        <h3 className={styles["ai-suggestion__title"]}>Gợi ý từ AI</h3>
      </div>

      <div className={styles["ai-suggestion__content-box"]}>
        {aiContent ? (
          <>
            <p className={styles["ai-suggestion__content-text"]}>{aiContent}</p>
            <div className={styles["ai-suggestion__content-actions"]}>
              <Button
                variant="ghost"
                onClick={onRetry}
                disabled={!aiContent || loadingEdit}
                className={styles["ai-suggestion__retry-btn"]}
              >
                <FiRefreshCw /> Retry
              </Button>
              <Button
                variant="secondary"
                onClick={handleInsertClick}
                disabled={!aiContent || loadingEdit}
                className={styles["ai-suggestion__insert-btn"]}
              >
                Insert
              </Button>
            </div>
          </>
        ) : (
          <p className={styles["ai-suggestion__placeholder"]}>
            Chưa có nội dung AI. Nhập chủ đề và bấm "AI Support" để AI gợi ý nội
            dung.
          </p>
        )}
      </div>

      <div className={styles["ai-suggestion__edit-form"]}>
        <label className={styles["ai-suggestion__label"]}>
          Yêu cầu chỉnh sửa/bổ sung
        </label>
        <div className={styles["ai-suggestion__wrapper"]}>
          <TextArea
            rows={2}
            placeholder={
              canEdit
                ? "Ví dụ: 'Đổi phong cách lịch sự hơn', hoặc 'Rút ngắn lại'..."
                : "Vui lòng tạo nội dung trước khi chỉnh sửa."
            }
            value={editInstruction}
            onChange={(e) => setEditInstruction(e.target.value)}
            className={styles["ai-suggestion__textarea"]}
            disabled={!canEdit || loadingEdit}
          />
        </div>
        <Button
          onClick={handleEditClick}
          disabled={!canEdit || loadingEdit || !editInstruction.trim()}
          className={styles["ai-suggestion__edit-btn"]}
        >
          {loadingEdit ? "AI đang chỉnh sửa..." : "Gửi yêu cầu chỉnh sửa"}
        </Button>
      </div>
    </div>
  );
}
