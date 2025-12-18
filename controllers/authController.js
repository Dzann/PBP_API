const db = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const SECRET = 'SECRET_KEY';

exports.register = async (req, res) => {
  const { username, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.query(
    'INSERT INTO users (username,password,role) VALUES (?,?,?)',
    [username, hashed, role],
    () => res.json({ message: 'Register berhasil' })
  );
};

exports.login = (req, res) => {
  const { username, password } = req.body;

  db.query(
    'SELECT * FROM users WHERE username=?',
    [username],
    async (err, result) => {
      if (!result.length) {
        return res.status(401).json({ message: 'Login gagal' });
      }

      const user = result[0];
      if (!(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Login gagal' });
      }

      const token = jwt.sign(
        { id: user.id, role: user.role },
        SECRET,
        { expiresIn: '1h' }
      );

      res.json({ token });
    }
  );
};
