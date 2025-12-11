"use client";

import Card from "@/components/Card/Card";
import Button from "@/components/Button/Button";
import AiContent from "./ContentStep/AiContent";
import styles from "./Step1.module.scss";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setTopic,
  setRequirement,
  setFinalContent,
  setImageContent,
  clearError,
  generatePost,
  editPost,
} from "@/store/slices/postSlice";

export default function ContentStep() {
  const dispatch = useAppDispatch();
  const {
    topic,
    requirement,
    aiContent,
    chatHistory,
    finalContent,
    imageContent,
    loadingGenerate,
    loadingEdit,
    loadingPublish,
    error,
  } = useAppSelector((state) => state.post);

  // Actions
  const handleSetTopic = (value: string) => {
    dispatch(setTopic(value));
    dispatch(clearError());
  };
  
  const handleSetRequirement = (value: string) =>
    dispatch(setRequirement(value));
  const handleSetFinalContent = (value: string) =>
    dispatch(setFinalContent(value));
  const handleSetImageContent = (value: string) =>
    dispatch(setImageContent(value));

  // Handlers
  const handleGenerate = async () => {
    if (!topic.trim()) {
      dispatch(clearError());
      return;
    }
    await dispatch(generatePost({ topic, requirement }));
  };
  const handleRetry = async () => {
    await handleGenerate();
  };
  const handleEdit = async (editInstruction: string) => {
    if (!editInstruction.trim() || !chatHistory.length) {
      dispatch(clearError());
      return;
    }
    await dispatch(editPost({ editInstruction, chatHistory }));
  };

  return (
    <div className={styles["content-step"]}>
      <Card className={styles["content-step__header"]}>
        <h3 className={styles["content-step__title"]}>Bước 1: Tạo nội dung</h3>
        <div className={styles["content-step__form-group"]}>
          <label className={styles["content-step__label"]}>
            Chủ đề bài đăng
          </label>
          <div className={styles["content-step__wrapper-title"]}>
            <input
              placeholder="Nhập chủ đề bạn muốn đăng..."
              value={topic}
              onChange={(e) => handleSetTopic(e.target.value)}
              className={styles["content-step__input-title"]}
            />
          </div>
        </div>
        <Button
          type="button"
          onClick={handleGenerate}
          disabled={loadingGenerate || !topic.trim()}
          className={styles["content-step__generate-btn"]}
        >
          {loadingGenerate ? "AI đang tạo nội dung..." : "AI Support"}
        </Button>
      </Card>
      <AiContent
        aiContent={aiContent}
        chatHistory={chatHistory}
        loadingEdit={loadingEdit}
        loadingPublish={loadingPublish}
        finalContent={finalContent}
        onRetry={handleRetry}
        onEdit={handleEdit}
        onSetFinalContent={handleSetFinalContent}
        onSetImageContent={handleSetImageContent}
      />
    </div>
  );
}
