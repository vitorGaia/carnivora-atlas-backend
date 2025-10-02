import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import ApiError from '../utils/ApiError';

const validate = (schema: { body?: Joi.ObjectSchema }) => (req: Request, res: Response, next: NextFunction) => {
  if (!schema.body) {
    return next();
  }

  const { error, value } = schema.body.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const errorMessage = error.details.map((detail) => detail.message).join(', ');
    return next(new ApiError(400, errorMessage));
  }

  req.body = value;
  
  return next();
};

export default validate;
