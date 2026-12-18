import { useEffect } from 'react';

// Stand-in for the 3D campus (FL3, #17). Genti replaces this file with the real model (G3, G4).
// The agreement between the page and this component is exactly the type below. Do not change it on one side only.
//
// Until the real model arrives, this stand-in reports a load error straight away, so the page shows the drawing.
// That way, turning SHOW_3D on too early never leaves an empty space.

export type Campus3DFailReason = 'no-webgl' | 'load-error' | 'timeout';

export type Campus3DProps = {
  /** The visitor chose FIMK. The page decides where to go. */
  onOpenFimk: () => void;
  /** 3D cannot run here. The page shows the drawing instead. Called at most once. */
  onFail: (reason: Campus3DFailReason) => void;
};

export default function Campus3D({ onFail }: Campus3DProps) {
  useEffect(() => {
    onFail('load-error');
  }, [onFail]);
  return null;
}
