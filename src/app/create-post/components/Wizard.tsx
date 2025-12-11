"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { ReactNode } from "react";
import Button from "@/components/Button/Button";
import styles from "./Wizard.module.scss";

interface WizardProps {
  steps: Array<{
    id: string;
    title: string;
    component: ReactNode;
  }>;
  canGoNext?: (step: number) => boolean;
  canGoPrev?: (step: number) => boolean;
}

export default function Wizard({ steps, canGoNext, canGoPrev }: WizardProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const stepParam = searchParams.get("step");
  const currentStep = stepParam
    ? Math.max(0, Math.min(steps.length - 1, parseInt(stepParam) - 1))
    : 0;

  const setStep = (step: number) => {
    const params = new URLSearchParams(Array.from(searchParams.entries()));
    params.set("step", String(step + 1));
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      if (!canGoNext || canGoNext(currentStep)) {
        setStep(currentStep + 1);
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      if (!canGoPrev || canGoPrev(currentStep)) {
        setStep(currentStep - 1);
      }
    }
  };

  return (
    <div className={styles["wizard"]}>
      {/* Step Indicator */}
      <div className={styles["wizard__steps"]}>
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`${styles["wizard__step"]} ${
              index === currentStep ? styles["wizard__step--active"] : ""
            } ${index < currentStep ? styles["wizard__step--completed"] : ""}`}
            onClick={() => setStep(index)}
          >
            <div className={styles["wizard__step-number"]}>{index + 1}</div>
            <div className={styles["wizard__step-title"]}>{step.title}</div>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className={styles["wizard__content"]}>
        {steps[currentStep]?.component}
      </div>

      {/* Navigation */}
      <div className={styles["wizard__navigation"]}>
        <Button
          variant="secondary"
          onClick={handlePrev}
          disabled={currentStep === 0}
        >
          Quay lại
        </Button>
        <div className={styles["wizard__step-indicator"]}>
          Bước {currentStep + 1} / {steps.length}
        </div>
        <Button
          onClick={handleNext}
          disabled={currentStep === steps.length - 1}
        >
          Tiếp theo
        </Button>
      </div>
    </div>
  );
}
