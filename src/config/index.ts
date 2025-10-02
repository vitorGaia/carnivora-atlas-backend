import Joi from 'joi';
import 'dotenv/config';

const envVarsSchema = Joi.object()
  .keys({
    NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
    PORT: Joi.number().default(3000),
    JWT_SECRET: Joi.string().required().description('Chave secreta para assinar o JWT'),
    JWT_EXPIRES_IN: Joi.number().default(86400).description('Tempo de expiração do JWT em segundos'),
    BCRYPT_SALT_ROUNDS: Joi.number().default(10).description('Custo do salt do bcrypt'),
  })
  .unknown();

const { value: envVars, error } = envVarsSchema.prefs({ errors: { label: 'key' } }).validate(process.env);

if (error) {
  throw new Error(`Erro na validação da configuração: ${error.message}`);
}

const config = {
  env: envVars.NODE_ENV as string,
  port: envVars.PORT as number,
  jwt: {
    secret: envVars.JWT_SECRET as string,
    expiresIn: envVars.JWT_EXPIRES_IN as number,
  },
  bcrypt: {
    saltRounds: envVars.BCRYPT_SALT_ROUNDS as number,
  },
};

export default config;
