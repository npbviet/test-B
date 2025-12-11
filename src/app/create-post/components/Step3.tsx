"use client";

import Card from "@/components/Card/Card";
import LastPreview from "./PreviewStep/LastPreview";
import styles from "./Step3.module.scss";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setFinalContent,
  setImageContent,
  editPost,
  publishPost,
} from "@/store/slices/postSlice";

export default function PreviewStep() {
  const dispatch = useAppDispatch();
  const {
    imageContent,
    finalContent,
    aiContent,
    finalImage,
    generatedImages,
    result,
    loadingPublish,
    chatHistory,
  } = useAppSelector((state) => state.post);
  const pageInfo = useAppSelector((state) => state.auth.pageInfo);

  if (!pageInfo) {
    return (
      <div className={styles["preview-step__loading"]}>
        <p>Đang tải thông tin...</p>
      </div>
    );
  }

  // Handlers
  const handleEdit = async (editInstruction: string) => {
    if (!editInstruction.trim() || !chatHistory.length) return;
    await dispatch(editPost({ editInstruction, chatHistory }));
  };
  const handlePublish = async (photoId?: string) => {
    const contentToPublish = finalContent.trim() || aiContent.trim();
    if (!contentToPublish) return;
    await dispatch(
      publishPost({
        content: contentToPublish,
        pageId: pageInfo.id,
        pageName: pageInfo.name,
        photoId,
      })
    );
  };
  const handleSetFinalContent = (value: string) =>
    dispatch(setFinalContent(value));
  const handleSetImageContent = (value: string) =>
    dispatch(setImageContent(value));

  return (
    <div className={styles["preview-step"]}>
      <Card className={styles["preview-step__header"]}>
        <h3 className={styles["preview-step__title"]}>
          Bước 3: Chỉnh sửa và đăng bài
        </h3>
      </Card>
      <LastPreview
        imageContent={imageContent}
        finalContent={finalContent}
        aiContent={aiContent}
        finalImage={finalImage || ""}
        generatedImages={generatedImages}
        pageInfo={pageInfo}
        result={result}
        loadingPublish={loadingPublish}
        onEdit={handleEdit}
        onPublish={handlePublish}
        onSetFinalContent={handleSetFinalContent}
        onSetImageContent={handleSetImageContent}
      />
    </div>
  );
}
