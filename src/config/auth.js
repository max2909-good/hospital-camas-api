require('dotenv').config();

module.exports = {
  JWT_SECRET: process.env.JWT_SECRET || 'tu_clave_secreta_super_segura',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '24h',
  BCRYPT_ROUNDS: parseInt(process.env.BCRYPT_ROUNDS) || 10
};
