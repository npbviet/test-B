"use client";

import styles from "./PostPreview.module.scss";
import { FaEarthAmericas } from "react-icons/fa6";
import { BiLike } from "react-icons/bi";
import { LiaCommentAlt } from "react-icons/lia";
import { PiShareFatLight } from "react-icons/pi";

type PreviewImage = { id: string; photoId?: string; preview: string };

export default function PostPreview({
  pageInfo,
  aiContent,
  finalContent,
  finalImage,
  result,
  uploadedImages = [],
}: {
  pageInfo: { id: string; name: string };
  aiContent: string;
  finalContent: string;
  finalImage?: string | null;
  result: any;
  uploadedImages?: PreviewImage[];
}) {
  return (
    <div className={styles["post-preview"]}>
      <h2 className={styles["post-preview__title"]}>Facebook Preview</h2>

      <div className={styles["post-preview__card"]}>
        {/* Header */}
        <div className={styles["post-preview__header"]}>
          <div className={styles["post-preview__avatar"]}></div>

          <div>
            <div className={styles["post-preview__page-name"]}>
              {pageInfo.name}
            </div>
            <div className={styles["post-preview__meta"]}>
              Just Now ·
              <FaEarthAmericas
                className={styles["post-preview__icon--global"]}
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className={styles["post-preview__content"]}>
          {finalContent.trim() ||
            aiContent.trim() ||
            "Nội dung bài đăng sẽ hiển thị ở đây."}
        </div>

        {(finalImage || uploadedImages.length > 0) && (
          <div className={styles["post-preview__image-wrapper"]}>
            <img
              src={finalImage || uploadedImages[0].preview}
              alt="Hình ảnh đã tải lên"
              className={styles["post-preview__image"]}
            />
          </div>
        )}

        {/* Actions */}
        <div className={styles["post-preview__actions"]}>
          <div className={styles["post-preview__action"]}>
            <BiLike className={styles["post-preview__icon--like"]} />
            Like
          </div>
          <div className={styles["post-preview__action"]}>
            <LiaCommentAlt className={styles["post-preview__icon--comment"]} />
            Comment
          </div>
          <div className={styles["post-preview__action"]}>
            <PiShareFatLight className={styles["post-preview__icon--share"]} />
            Share
          </div>
        </div>
      </div>

      {/* Success message */}
      {result?.success && (
        <div className={styles["post-preview__success"]}>
          <div className={styles["post-preview__success-header"]}>
            Đăng thành công!
          </div>

          <p className={styles["post-preview__success-info"]}>
            Trang: <strong>{result.pageName || pageInfo.name}</strong>
          </p>

          {result.url && (
            <a
              href={result.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles["post-preview__link"]}
            >
              Xem bài viết trên Facebook
            </a>
          )}

          <div className={styles["post-preview__timestamp"]}>
            Đăng lúc: {result.postedAt}
          </div>
        </div>
      )}
    </div>
  );
}
