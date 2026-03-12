const AuthService = require('../services/auth.service');

const ALLOWED_ROLES = ['parent', 'mentor'];

const signup = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!ALLOWED_ROLES.includes(role)) {
      return res.status(400).json({
        error: `Invalid role. Allowed values: ${ALLOWED_ROLES.join(', ')}.`,
      });
    }

    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters.' });
    }

    const { user, token } = await AuthService.signup({ name, email, password, role });

    return res.status(201).json({ user, token });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await AuthService.login({ email, password });

    return res.status(200).json({ user, token });
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res) => {
  return res.status(200).json({ user: req.user });
};

module.exports = { signup, login, getMe };
