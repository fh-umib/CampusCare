import { Router } from 'express';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    professors: [
      { id: 'sample-1', name: 'Profesor A (shembull)', title: 'Prof. dr.', officeCode: null, consultationHours: 'E hënë 10:00–12:00 (Shembull)', sourceUrl: null, checkedAt: null, isSample: true },
      { id: 'sample-2', name: 'Profesor B (shembull)', title: 'Prof. asoc. dr.', officeCode: null, consultationHours: 'E mërkurë 13:00–15:00 (Shembull)', sourceUrl: null, checkedAt: null, isSample: true },
      { id: 'sample-3', name: 'Profesor C (shembull)', title: 'Prof. ass. dr.', officeCode: null, consultationHours: null, sourceUrl: null, checkedAt: null, isSample: true },
    ],
  });
});

export const professorsRoutes = router;
export default professorsRoutes;
