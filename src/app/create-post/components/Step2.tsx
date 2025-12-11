"use client";

import Card from "@/components/Card/Card";
import AiImage from "./ImageStep/AiImage";
import styles from "./Step2.module.scss";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setFinalImage,
  generateImagesFromContent,
} from "@/store/slices/postSlice";

export default function ImageStep() {
  const dispatch = useAppDispatch();
  const {
    imageContent,
    generatedImages,
    finalImage,
    loadingImage,
    loadingEdit,
  } = useAppSelector((state) => state.post);

  // Handlers
  const handleGenerateImages = async () => {
    const prompt = imageContent.trim();
    if (!prompt) return;
    await dispatch(generateImagesFromContent({ prompt }));
  };
  const handleSetFinalImage = (img: string) => dispatch(setFinalImage(img));

  return (
    <div className={styles["image-step"]}>
      <Card className={styles["image-step__header"]}>
        <h3 className={styles["image-step__title"]}>
          Bước 2: Tạo và chỉnh sửa hình ảnh
        </h3>
        {!imageContent && (
          <p className={styles["image-step__hint"]}>
            Vui lòng hoàn thành Bước 1 và lưu nội dung để tạo ảnh.
          </p>
        )}
      </Card>

      <AiImage
        imageContent={imageContent}
        generatedImages={generatedImages}
        finalImage={finalImage}
        loadingImage={loadingImage}
        loadingEdit={loadingEdit}
        onGenerateImages={handleGenerateImages}
        onRetry={async () => {}}
        onInsertFinalImage={handleSetFinalImage}
      />
    </div>
  );
}
