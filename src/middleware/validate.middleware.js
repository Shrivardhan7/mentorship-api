/**
 * Validates that required fields are present and non-empty in req.body.
 * Usage: validate('name', 'email', 'password')
 */
const validate = (...fields) => {
  return (req, res, next) => {
    const missing = fields.filter(
      (f) => req.body[f] === undefined || req.body[f] === null || String(req.body[f]).trim() === ''
    );

    if (missing.length > 0) {
      return res.status(400).json({
        error: `Missing required field(s): ${missing.join(', ')}.`,
      });
    }

    next();
  };
};

/**
 * Basic email format check.
 */
const validateEmail = (req, res, next) => {
  const { email } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email && !emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format.' });
  }

  next();
};

module.exports = { validate, validateEmail };
