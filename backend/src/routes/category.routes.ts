import { Router } from "express";
import { CategoryController } from "../controllers/category.controller.js";
import {
  CategorySchema,
  CategorySchemaPatch,
} from "../validators/category.validator.js";
import { bodyValidator, paramValidator } from "../middleware/Validators.js";
import { IdParamsSchema } from "../validators/general.validators.js";
import { CheckAuth } from "../middleware/CheckAuth.js";

const categoryRouter = Router();

const adminOnly = CheckAuth({ isStrict: true, accessedRoles: ["ADMIN"] });

categoryRouter.post(
  "/",
  adminOnly,
  bodyValidator(CategorySchema),
  CategoryController.create,
);

categoryRouter.get("/", CategoryController.get);

categoryRouter.patch(
  "/:id",
  adminOnly,
  paramValidator(IdParamsSchema),
  bodyValidator(CategorySchemaPatch),
  CategoryController.update,
);

categoryRouter.delete(
  "/:id",
  adminOnly,
  paramValidator(IdParamsSchema),
  CategoryController.delete,
);

export default categoryRouter;
