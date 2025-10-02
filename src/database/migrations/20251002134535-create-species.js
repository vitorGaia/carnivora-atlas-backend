'use strict';

const createSpeciesMigration = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Species', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      nome_cientifico: {
        type: Sequelize.STRING
      },
      nome_popular: {
        type: Sequelize.STRING
      },
      familia: {
        type: Sequelize.STRING
      },
      origem: {
        type: Sequelize.STRING
      },
      dificuldade: {
        type: Sequelize.STRING
      },
      descricao: {
        type: Sequelize.TEXT
      },
      imagem_url: {
        type: Sequelize.STRING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Species');
  }
};

module.exports = createSpeciesMigration;