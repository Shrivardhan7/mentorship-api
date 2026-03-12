const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.model');

const SALT_ROUNDS = 12;

const AuthService = {
  async signup({ name, email, password, role }) {
    const existing = await UserModel.findByEmail(email);
    if (existing) {
      const err = new Error('Email is already registered.');
      err.status = 409;
      throw err;
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await UserModel.create({ name, email, passwordHash, role });
    const token = AuthService.signToken(user);

    return { user, token };
  },

  async login({ email, password }) {
    const user = await UserModel.findByEmail(email);
    if (!user) {
      const err = new Error('Invalid email or password.');
      err.status = 401;
      throw err;
    }

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      const err = new Error('Invalid email or password.');
      err.status = 401;
      throw err;
    }

    const { password_hash, ...safeUser } = user;
    const token = AuthService.signToken(safeUser);

    return { user: safeUser, token };
  },

  signToken(user) {
    return jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
  },
};

module.exports = AuthService;
