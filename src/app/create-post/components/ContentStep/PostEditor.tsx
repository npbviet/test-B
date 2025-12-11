"use client";
import TextArea from "@/components/TextArea/TextArea";
import styles from "./PostEditor.module.scss";
import Button from "@/components/Button/Button";
import { BsEmojiWink } from "react-icons/bs";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Alert from "@/components/Alert/Alert";

export default function PostEditor({
  draftContent,
  setDraftContent,
  setImageContent,
  setFinalContent,
  isSaving,
}: {
  draftContent: string;
  setDraftContent: (v: string) => void;
  setImageContent: (v: string) => void;
  setFinalContent: (v: string) => void;
  isSaving: boolean;
}) {
  const [alert, setAlert] = useState<{
    type: "success" | "danger";
    message: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSave = async () => {
    setSaving(true);
    try {
      setImageContent(draftContent);
      setFinalContent(draftContent);
      await new Promise((resolve) => setTimeout(resolve, 800));
      setAlert({ type: "success", message: "Lưu nội dung thành công!" });
      setTimeout(() => {
        setAlert(null);
        const params = new URLSearchParams(Array.from(searchParams.entries()));
        params.set("step", "2");
        router.replace(`?${params.toString()}`, { scroll: false });
      }, 1200);
    } catch (e) {
      setAlert({
        type: "danger",
        message: "Lưu nội dung thất bại. Vui lòng thử lại.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles["post-editor"]}>
      <div className={styles["post-editor__header"]}>
        <h3 className={styles["post-editor__title"]}>Nội dung sẽ đăng</h3>
      </div>

      <div className={styles["post-editor__wrapper"]}>
        <TextArea
          placeholder="Nội dung cuối cùng sẽ đăng lên fanpage..."
          value={draftContent}
          onChange={(e) => setDraftContent(e.target.value)}
          className={styles["post-editor__textarea"]}
          disabled={isSaving}
        />

        <div className={styles["post-editor__toolbar"]}>
          <Button
            variant="ghost"
            onClick={() => console.log("Mở bảng chọn icon")}
            className={styles["post-editor__toolbar-btn"]}
            aria-label="Thêm biểu tượng cảm xúc"
            disabled={isSaving}
          >
            <span className={styles["post-editor__icon-btn"]}>
              <BsEmojiWink />
            </span>
          </Button>

          <Button
            variant="ghost"
            onClick={() => console.log("Thêm Hashtag")}
            className={styles["post-editor__toolbar-btn"]}
            aria-label="Thêm hashtag"
            disabled={isSaving}
          >
            <span className={styles["post-editor__icon-btn"]}>#</span>
          </Button>
        </div>
      </div>

      <div className={styles["post-editor__actions"]}>
        <Button
          type="button"
          onClick={handleSave}
          disabled={saving || isSaving || !draftContent.trim()}
          className={styles["post-editor__publish-btn"]}
        >
          {saving || isSaving ? "Đang lưu..." : "Lưu nội dung"}
        </Button>
      </div>
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          duration={alert.type === "success" ? 1200 : 0}
          onDismiss={() => setAlert(null)}
        />
      )}
    </div>
  );
}
