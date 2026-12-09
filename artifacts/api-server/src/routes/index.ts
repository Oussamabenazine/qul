import { Router, type IRouter } from "express";
import healthRouter from "./health";
import progressRouter from "./progress";
import quranRouter from "./quran";

const router: IRouter = Router();

router.use(healthRouter);
router.use(progressRouter);
router.use(quranRouter);

export default router;
