import express from 'express';
import authRoutes from './auth.routes.js';
import storyRoute from './story.routes.js';
import {authCheck} from "../middleware/auth-check.js";

const router = express.Router();

router.use('/auth', authRoutes)
router.use('/story', authCheck, storyRoute)

export default router;