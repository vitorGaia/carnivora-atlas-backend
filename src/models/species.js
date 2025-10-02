'use strict';
const {
  Model
} = require('sequelize');

const defineSpeciesModel = (sequelize, DataTypes) => {
  class Species extends Model {
    static associate(models) {
      // define association here
    }
  }
  Species.init({
    nome_cientifico: DataTypes.STRING,
    nome_popular: DataTypes.STRING,
    familia: DataTypes.STRING,
    origem: DataTypes.STRING,
    dificuldade: DataTypes.STRING,
    descricao: DataTypes.TEXT,
    imagem_url: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Species',
  });
  return Species;
};

module.exports = defineSpeciesModel;