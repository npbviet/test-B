import styles from "./TextArea.module.scss";
import { TextareaHTMLAttributes } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
}

export default function TextArea({ className, ...props }: TextAreaProps) {
  return (
    <textarea
      className={`${styles.textarea} ${className || ""}`.trim()}
      {...props}
    />
  );
}
