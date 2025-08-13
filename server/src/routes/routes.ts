import { Router } from "express";
import Joi from "joi";
import { validateQuery } from "../validate";
import {
  getStates,
  getStateDates,
  getDashboardData,
} from "../controllers/salesController";

const router = Router();

// Joi schema for dashboard query
const dashboardSchema = Joi.object({
  state: Joi.string().trim().min(1).required().messages({
    "string.empty": "state must not be empty",
    "any.required": "state is required",
  }),
  startDate: Joi.date()
    .iso()
    .required()
    .messages({ "any.required": "startDate is required" }),
  endDate: Joi.date().iso().min(Joi.ref("startDate")).required().messages({
    "date.min": "endDate must be greater than or equal to startDate",
    "any.required": "endDate is required",
  }),
});

// Routes
router.get("/states", getStates);
router.get("/state-dates/:state", getStateDates);
router.get("/dashboard", validateQuery(dashboardSchema), getDashboardData);

export default router;
