import { createContext, useContext } from 'react';

// Shared context — in its own file so Fast Refresh works correctly
export const ToastContext = createContext(null);

export function useToast() {
  return useContext(ToastContext);
}
