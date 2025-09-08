import React, { useState, useEffect } from 'react';

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('http://localhost:3001/api/data');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Получение массива с сервера</h1>
      <button onClick={fetchData} disabled={loading}>
        {loading ? 'Загрузка...' : 'Получить данные'}
      </button>
      
      {error && <p style={{ color: 'red' }}>Ошибка: {error}</p>}
      
      {data.length > 0 && (
        <div>
          <h2>Данные с сервера:</h2>
          <p>{data.join(', ')}</p>
          <ul>
            {data.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default App;