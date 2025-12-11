import { useEffect, useMemo, useState } from "react";
import AiImageEditor from "./AiImageEditor";
import AiImageCreator from "./AiImageCreator";

interface AiImageProps {
  imageContent: string;
  generatedImages: string[];
  finalImage: string | null;
  loadingImage: boolean;
  loadingEdit: boolean;
  onGenerateImages: () => Promise<void>;
  onRetry: () => Promise<void>;
  onInsertFinalImage: (img: string) => void;
}

export default function AiImage({
  imageContent,
  generatedImages,
  finalImage,
  loadingImage,
  loadingEdit,
  onGenerateImages,
  onRetry,
  onInsertFinalImage,
}: AiImageProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(finalImage);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);

  useEffect(() => {
    // Auto-generate when imageContent xuất hiện
    if (imageContent.trim()) {
      onGenerateImages();
    }
  }, [imageContent]);

  const displayedImages = useMemo(
    () => generatedImages.slice(0, 2),
    [generatedImages]
  );

  useEffect(() => {
    // Cập nhật selected khi có finalImage từ store
    if (finalImage) {
      setSelectedImage(finalImage);
      if (!selectedImages.includes(finalImage)) {
        setSelectedImages((prev) => [...prev, finalImage]);
      }
    }
  }, [finalImage, selectedImages]);

  const selectImage = (img: string) => {
    setSelectedImage(img);
    setSelectedImages((prev) => {
      const next = prev.includes(img) ? prev : [...prev, img];
      return next;
    });
  };

  const handleRetryLocal = async () => {
    await onGenerateImages();
    await onRetry();
  };

  const handleInsert = (img: string | null) => {
    if (!img) return;
    onInsertFinalImage(img);
  };

  return (
    <div style={{ display: "flex", gap: "16px" }}>
      <div style={{ flex: 1 }}>
        <AiImageCreator
          imageContent={imageContent}
          images={displayedImages}
          selectedImage={selectedImage}
          selectedImages={selectedImages}
          loadingImage={loadingImage}
          onGenerateFromContent={onGenerateImages}
          onSelectImage={selectImage}
        />
      </div>

      <div style={{ flex: 1 }}>
        <AiImageEditor
          imageUrl={selectedImage || finalImage || ""}
          onRetry={handleRetryLocal}
          onInsert={handleInsert}
          loadingEdit={loadingEdit}
          canEdit={Boolean(selectedImage || finalImage)}
        />
      </div>
    </div>
  );
}
