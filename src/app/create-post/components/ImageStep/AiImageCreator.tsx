import Button from "@/components/Button/Button";
import Card from "@/components/Card/Card";
import styles from "./AiImageCreator.module.scss";

interface AiImageCreatorProps {
  imageContent: string;
  images: string[];
  selectedImage: string | null;
  selectedImages: string[];
  loadingImage: boolean;
  onGenerateFromContent: () => void;
  onSelectImage: (img: string) => void;
}

export default function AiImageCreator({
  imageContent,
  images,
  selectedImage,
  onSelectImage,
}: AiImageCreatorProps) {
  return (
    <Card className={styles["ai-image-creator"]}>
      <div className={styles["ai-image-creator__header"]}>
        <h3 className={styles["ai-image-creator__title"]}>
          Tạo ảnh từ nội dung cuối
        </h3>
        <div className={styles["ai-image-creator__content"]}>
          <strong>Nội dung: {" "}</strong>
          {imageContent
            ? imageContent.slice(0, 60) +
              (imageContent.length > 60 ? "..." : "")
            : "Chưa có"}
        </div>
      </div>

      <div className={styles["ai-image-creator__images"]}>
        {images.map((img) => (
          <button
            key={img}
            onClick={() => onSelectImage(img)}
            className={styles["ai-image-creator__image-btn"]}
            // style={{
            //   border:
            //     img === selectedImage ? "2px solid #2f8bfd" : "1px solid #ddd",
            //   borderRadius: 8,
            //   overflow: "hidden",
            //   padding: 0,
            //   cursor: "pointer",
            //   background: "#fff",
            // }}
          >
            <img
              src={img}
              alt="generated"
              className={styles["ai-image-creator__image"]}
              // style={{ width: "100%", height: 160, objectFit: "cover" }}
            />
          </button>
        ))}
      </div>

      {/* <div
        style={{
          marginTop: 12,
          display: "flex",
          gap: 8,
          overflowX: "auto",
        }}
      >
        {selectedImages.map((img) => (
          <img
            key={img}
            src={img}
            alt="selected"
            style={{
              width: 80,
              height: 80,
              objectFit: "cover",
              borderRadius: 6,
              border: "1px solid #ddd",
            }}
          />
        ))}
        {selectedImages.length === 0 && (
          <span style={{ color: "#666" }}>Chưa có hình ảnh được chọn</span>
        )}
      </div> */}
    </Card>
  );
}
