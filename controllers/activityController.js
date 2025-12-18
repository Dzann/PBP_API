const db = require("../config/database");

exports.getActivities = (req, res) => {
  db.query("SELECT * FROM activities", (err, result) => {
    res.json(result);
  });
};

exports.createActivity = (req, res) => {
  const { title, description, date } = req.body;

  const sql = `
    INSERT INTO activities (title, description, date)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [title, description, date], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Kegiatan ditambahkan' });
  });
};


exports.updateActivity = (req, res) => {
  const { title, description, date } = req.body;

  const sql = `
    UPDATE activities
    SET title = ?, description = ?, date = ?
    WHERE id = ?
  `;

  db.query(sql, [title, description, date, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Kegiatan diperbarui' });
  });
};


exports.joinActivity = (req, res) => {
  const sql = `
    INSERT INTO activity_participants (user_id, activity_id)
    VALUES (?, ?)
  `;

  db.query(sql, [req.user.id, req.params.id], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Berhasil mendaftar kegiatan' });
  });
};
