import Card from "@/components/Card/Card";
import FinalPost from "./FinalPost";
import PostPreview from "./PostPreview";
import styles from "./LastPreview.module.scss";

interface LastPreviewProps {
  imageContent: string;
  finalContent: string;
  aiContent: string;
  finalImage: string;
  generatedImages: string[];
  pageInfo: any;
  result: any;
  loadingPublish: boolean;
  onEdit: (instruction: string) => Promise<void>;
  onPublish: (photoId?: string) => Promise<void>;
  onSetFinalContent: (value: string) => void;
  onSetImageContent: (value: string) => void;
}

export default function LastPreview({
  imageContent,
  finalContent,
  aiContent,
  finalImage,
  generatedImages,
  pageInfo,
  result,
  loadingPublish,
  onEdit,
  onPublish,
  onSetFinalContent,
  onSetImageContent,
}: LastPreviewProps) {
  return (
    <div className={styles["last-preview__layout"]}>
      <Card className={styles["last-preview__final-post"]}>
        <FinalPost
          finalContent={finalContent}
          loadingPublish={loadingPublish}
          onSetFinalContent={onSetFinalContent}
          onPublish={onPublish}
        />
        {imageContent && (
          <div className={styles["last-preview__ai-images"]}>
            <img src={imageContent} alt="Preview" />
          </div>
        )}
      </Card>
      <Card>
        <PostPreview
          pageInfo={pageInfo}
          aiContent={aiContent}
          finalContent={finalContent}
          finalImage={finalImage}
          result={result}
          uploadedImages={
            finalImage
              ? [{ id: "final", preview: finalImage }]
              : generatedImages.map((preview, idx) => ({
                  id: String(idx),
                  photoId: "",
                  preview,
                }))
          }
        />
      </Card>
    </div>
  );
}
