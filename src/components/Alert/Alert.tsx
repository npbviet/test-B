import { useEffect, useMemo, useState } from "react";
import {
  RiCheckLine,
  RiCloseLine,
  RiErrorWarningLine,
  RiInformationLine,
  RiAlertLine,
} from "react-icons/ri";
import { BiError } from "react-icons/bi";
import styles from "./Alert.module.scss";

type AlertType = "success" | "danger" | "warning" | "info";

interface Props {
  type?: AlertType;
  message: string;
  duration?: number; 
  onDismiss: () => void; 
}

const ALERT_CONFIG: Record<AlertType, { title: string; icon: JSX.Element }> = {
  success: { title: "Thành công", icon: <RiCheckLine /> },
  danger: { title: "Có lỗi xảy ra", icon: <BiError /> },
  warning: { title: "Cảnh báo", icon: <RiAlertLine /> },
  info: { title: "Thông báo", icon: <RiInformationLine /> },
};

export default function Alert({
  type = "info",
  message,
  duration = 5000,
  onDismiss, 
}: Props) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onDismiss(); 
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onDismiss]);


  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss();  
  };

  const config = ALERT_CONFIG[type] || ALERT_CONFIG.info;

  if (!isVisible) return null;

  return (
    <div className={`${styles.alert} ${styles[`alert--${type}`]}`}>
      <div className={styles.alert__bar} />
      <div className={styles.alert__icon}>{config.icon}</div>
      <div className={styles.alert__content}>
        <div className={styles.alert__title}>{config.title}</div>
        <div className={styles.alert__message}>{message}</div>
      </div>
      <button
        className={styles.alert__close}
        onClick={handleDismiss}
        aria-label="Đóng thông báo"
      >
        <RiCloseLine />
      </button>
    </div>
  );
}
