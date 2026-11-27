import { Router } from "express";
import { CheckAuth } from "../middleware/CheckAuth.js";
import { ExerciseController } from "../controllers/exercise.controller.js";
import {
  bodyValidator,
  paramValidator,
  queryValidator,
} from "../middleware/Validators.js";
import { IdParamsSchema } from "../validators/general.validators.js";
import {
  ExerciseCategroyUpdate,
  ExerciseFilters,
  ExerciseSchema,
  ExerciseSchemaPatch,
} from "../validators/exercise.validator.js";

const ExerciseRoter = Router();

const adminOnly = CheckAuth({ isStrict: true, accessedRoles: ["ADMIN"] });

ExerciseRoter.get(
  "/",
  CheckAuth(),
  queryValidator(ExerciseFilters),
  ExerciseController.get,
);

ExerciseRoter.delete(
  "/:id",
  adminOnly,
  paramValidator(IdParamsSchema),
  ExerciseController.delete,
);

ExerciseRoter.post(
  "/",
  adminOnly,
  bodyValidator(ExerciseSchema),
  ExerciseController.post,
);

ExerciseRoter.patch(
  "/:id",
  adminOnly,
  paramValidator(IdParamsSchema),
  bodyValidator(ExerciseSchemaPatch),
  ExerciseController.patch,
);

ExerciseRoter.get(
  "/:id",
  paramValidator(IdParamsSchema),
  CheckAuth(),
  ExerciseController.getOne,
);

ExerciseRoter.post(
  "/connectToCategory",
  adminOnly,
  bodyValidator(ExerciseCategroyUpdate),
  ExerciseController.connectToCategory,
);

ExerciseRoter.post(
  "/disconnectToCategory",
  adminOnly,
  bodyValidator(ExerciseCategroyUpdate),
  ExerciseController.disconnectToCategroy,
);

export default ExerciseRoter;
