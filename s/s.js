const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;


app.use(cors());
app.use(express.json());


const serverData = ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'];

app.get('/api/data', async (req, res) => {
  try {
    res.json(serverData);
    
  } catch (error) {
    console.error('Ошибка сервера:', error);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});