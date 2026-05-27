require('dotenv').config();

const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./db');

app.use(cors());
app.use(express.json());

app.get('/tasks', (req, res) => {

  const sql = 'SELECT * FROM tasks';

  db.query(sql, (err, result) => {

    if (err) {
      res.status(500).json(err);
    } else {
      res.json(result);
    }

  });
});

app.post('/ai-suggest', async (req, res) => {

  console.log('AI endpoint called');
  console.log(req.body);

  try {

    const { task } = req.body;
    
    const motivations = [
      "Hebatnya Eira! Setiap langkah kecil membawa kepada kejayaan besar. Teruskan! ✨",
      "Jangan bandingkan proses anda dengan orang lain. Anda sedang melakukan yang terbaik! 🌈",
      "Satu lagi tugasan ditambah, satu lagi langkah ke arah impian anda. You got this! 💪",
      "Ingat, produktiviti bukan tentang sibuk, tapi tentang fokus. Rehat sebentar jika perlu. 🌸",
      "Wah, senarai tugasan makin penuh! Ini bukti Eira seorang yang komited. Cayalah! 🌟",
      "Fokus pada satu langkah di depan mata. Gunung pun boleh didaki jika kita konsisten! 🚀"
    ];

    const randomQuote = motivations[Math.floor(Math.random() * motivations.length)];

    res.json({
      suggestion: randomQuote
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message
    });

  }
});

app.get('/test-ai', async (req, res) => {

  try {

    // Mock AI response
    const suggestions = `• Create a study schedule and stick to it
• Take regular breaks using the Pomodoro technique
• Review and revise notes daily for better retention`;

    res.send(suggestions);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message
    });

  }
});

app.post('/tasks', (req, res) => {

  const { text } = req.body;

  const sql = 'INSERT INTO tasks (text) VALUES (?)';

  db.query(sql, [text], (err, result) => {

    if (err) {

      res.status(500).json(err);

    } else {

      res.json({
        id: result.insertId,
        text: text,
        message: 'Task saved'
      });

    }

  });
});

app.delete('/tasks/:id', (req, res) => {

  const id = req.params.id;

  const sql = 'DELETE FROM tasks WHERE id = ?';

  db.query(sql, [id], (err, result) => {

    if (err) {

      res.status(500).json(err);

    } else {

      res.json({
        message: 'Task deleted'
      });

    }

  });
});

app.get('/users', (req, res) => {

  const users = [
    { id: 1, name: 'Ali' },
    { id: 2, name: 'Abu' }
  ];

  res.json(users);
});

app.listen(3000, () => {

  console.log('Server running on port 3000');

});