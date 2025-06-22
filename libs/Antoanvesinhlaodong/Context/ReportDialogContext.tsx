// contexts/NotificationDialogContext.tsx
import { createContext, useContext, useState, ReactNode } from "react";
import { FieldCase, FieldType } from "../components/Dialog/NotificationDialog";

export interface NotificationDialogProps {
  open: boolean;
  onClose: () => void;
  type?: FieldType;
  caseType?: FieldCase;
  message?: string;
}

interface NotificationDialogContextProps {
  showNotification: (
    props: Omit<NotificationDialogProps, "open" | "onClose">
  ) => void;
  closeNotification: () => void;
  notiProps: NotificationDialogProps;
}

const NotificationDialogContext = createContext<
  NotificationDialogContextProps | undefined
>(undefined);

export const NotificationDialogProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [notiProps, setNotiProps] = useState<NotificationDialogProps>({
    open: false,
    onClose: () => setNotiProps((prev) => ({ ...prev, open: false })),
    type: "success",
    caseType: "Create_Success",
    message: "",
  });

  const showNotification = (
    props: Omit<NotificationDialogProps, "open" | "onClose">
  ) => {
    setNotiProps({
      ...props,
      open: true,
      onClose: () => setNotiProps((prev) => ({ ...prev, open: false })),
    });

    setTimeout(() => {
      setNotiProps((prev) => ({ ...prev, open: false }));
    }, 3000);
  };

  const closeNotification = () => {
    notiProps.onClose();
  };

  return (
    <NotificationDialogContext.Provider
      value={{ showNotification, closeNotification, notiProps }}
    >
      {children}
    </NotificationDialogContext.Provider>
  );
};

export const useNotificationDialog = () => {
  const context = useContext(NotificationDialogContext);
  if (!context) {
    throw new Error(
      "useNotificationDialog must be used within a NotificationDialogProvider"
    );
  }
  return context;
};
