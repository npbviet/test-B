import Card from "@/components/Card/Card";
import { useEffect, useState } from "react";
import AiSuggestion from "./AiSuggestion";
import PostEditor from "./PostEditor";
import styles from "./AiContent.module.scss";
import Alert from "@/components/Alert/Alert";

type GeminiChatHistory = Array<{
  role: "user" | "model";
  parts: Array<{ text: string }>;
}>;

interface AiContentProps {
  aiContent: string;
  chatHistory: GeminiChatHistory;
  loadingEdit: boolean;
  loadingPublish: boolean;
  finalContent: string;
  onRetry: () => Promise<void>;
  onEdit: (instruction: string) => Promise<void>;
  onSetFinalContent: (value: string) => void;
  onSetImageContent: (value: string) => void;
}

export default function AiContent({
  aiContent,
  chatHistory,
  loadingEdit,
  loadingPublish,
  finalContent,
  onRetry,
  onEdit,
  onSetFinalContent,
  onSetImageContent,
}: AiContentProps) {
  const [draftContent, setDraftContent] = useState(finalContent);

  return (
    <div className={styles["create-post__layout"]}>
      <Card className={styles["create-post__card-suggestion"]}>
        <AiSuggestion
          aiContent={aiContent}
          handleEdit={onEdit}
          onRetry={onRetry}
          loadingEdit={loadingEdit}
          canEdit={!!aiContent || chatHistory.length > 0}
          setDraftContent={setDraftContent}
        />
      </Card>
      <Card className={styles["create-post__card-content"]}>
        <PostEditor
          draftContent={draftContent}
          setDraftContent={setDraftContent}
          setImageContent={onSetImageContent}
          setFinalContent={onSetFinalContent}
          isSaving={loadingPublish}
        />
      </Card>
    </div>
  );
}
