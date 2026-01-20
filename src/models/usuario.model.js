const db = require('../config/database');
const bcrypt = require('bcryptjs');

class Usuario {
  static async findAll() {
    const [rows] = await db.query(
      'SELECT id, username, email, nombres, apellidos, rol, activo FROM usuarios WHERE activo = 1'
    );
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query(
      'SELECT id, username, email, nombres, apellidos, rol, activo FROM usuarios WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async findByUsername(username) {
    const [rows] = await db.query(
      'SELECT * FROM usuarios WHERE username = ? AND activo = 1',
      [username]
    );
    return rows[0];
  }

  static async findByEmail(email) {
    const [rows] = await db.query(
      'SELECT * FROM usuarios WHERE email = ? AND activo = 1',
      [email]
    );
    return rows[0];
  }

  static async create(data) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const userData = { ...data, password: hashedPassword };
    
    const [result] = await db.query('INSERT INTO usuarios SET ?', userData);
    return result.insertId;
  }

  static async update(id, data) {
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    
    const [result] = await db.query('UPDATE usuarios SET ? WHERE id = ?', [data, id]);
    return result.affectedRows;
  }

  static async delete(id) {
    const [result] = await db.query('UPDATE usuarios SET activo = 0 WHERE id = ?', [id]);
    return result.affectedRows;
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}

module.exports = Usuario;
