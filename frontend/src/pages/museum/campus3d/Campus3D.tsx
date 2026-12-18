import { useEffect } from 'react';

// Stand-in for the 3D campus (FL3, #17, plan #61). Genti replaces this file with the real one (G3, G4).
// The real component shows everything on /muzeu by itself: the campus from above, the film to FIMK's door
// with "Kalo videon", and the choice of faculty with "Kthehu te kampusi".
// The agreement between the page and this component is exactly the type below. Do not change it on one side only.
//
// Until the real component arrives, this stand-in reports a load error straight away,
// so /muzeu goes straight to the museum (/muzeu/fimk). It never leaves an empty space.

export type Campus3DFailReason = 'no-webgl' | 'load-error' | 'timeout';

export type Campus3DProps = {
  /** The visitor chose "Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike". The page opens the museum. */
  onOpenFimk: () => void;
  /** "Fakulteti Ekonomik". The page does not pass it yet, so the button shows "së shpejti". */
  onOpenEkonomik?: () => void;
  /** 3D cannot run here. The page goes straight to the museum. Called at most once. */
  onFail: (reason: Campus3DFailReason) => void;
};

export default function Campus3D({ onFail }: Campus3DProps) {
  useEffect(() => {
    onFail('load-error');
  }, [onFail]);
  return null;
}
