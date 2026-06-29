import * as Clipboard from 'expo-clipboard';
import { useCallback, useState } from 'react';
import { useHaptics } from './useHaptics';

export const useClipboard = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { success } = useHaptics();

  const copy = useCallback(async (text: string, id: string = 'global') => {
    try {
      await Clipboard.setStringAsync(text);
      success();
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
      return true;
    } catch (e) {
      console.error('Clipboard copy failed', e);
      return false;
    }
  }, [success]);

  return { copy, isCopied: (id: string) => copiedId === id, copiedId };
};
