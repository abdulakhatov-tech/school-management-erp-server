import { Router } from "express";
import { signIn } from "../../../controllers/auth";

const router = Router();

// Method: POST -> Signing in;
router.post("/sign-in", signIn);

export default router;
