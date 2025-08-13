///validate.ts
import { Request, Response, NextFunction } from "express";
import Joi, { Schema } from "joi";

export const validateQuery =
  (schema: Schema) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.validate(req.query, {
      abortEarly: false,
      convert: true,
    });

    if (result.error) {
      const details = result.error.details.map((d) => d.message);
      return res
        .status(200)
        .json({ status: false, msg: details[0], result: null });
    }

    // attach the validated/converted values back to req.query
    Object.assign(req.query, result.value);
    next();
  };
