'use strict';

import { Sequelize, DataTypes, Model, ModelCtor } from 'sequelize';
import defineUserModel from './user';
import defineSpeciesModel from './species';

type ModelWithAssociate = ModelCtor<Model<any, any>> & {
  associate?: (db: Db) => void;
};

export interface Db {
  sequelize: Sequelize;
  Sequelize: typeof Sequelize;
  User: ModelWithAssociate;
  Species: ModelWithAssociate;
}

const env = process.env.NODE_ENV || 'development';
const config = require(__dirname + '/../config/database.js')[env];
const db: Partial<Db> = {};

const sequelize = new Sequelize(config.database, config.username, config.password, config);

db.User = defineUserModel(sequelize, DataTypes);
db.Species = defineSpeciesModel(sequelize, DataTypes);

const models = [db.User, db.Species];

for (const model of models) {
  if (model && model.associate) {
    model.associate(db as Db);
  }
}

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db as Db;
