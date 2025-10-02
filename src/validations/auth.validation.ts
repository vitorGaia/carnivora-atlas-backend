import Joi from 'joi';

const authValidation = {
  register: {
    body: Joi.object().keys({
      nome: Joi.string().required(),
      email: Joi.string().required().email(),
      password: Joi.string().required().min(6),
    }),
  },
  login: {
    body: Joi.object().keys({
      email: Joi.string().required().email(),
      password: Joi.string().required(),
    }),
  },
};

export default authValidation;
