import React, { useEffect, useState } from 'react';

function App() {
  const [mensagem, setMensagem] = useState('');
  useEffect(() => {
    fetch('http://localhost:5000/api')
      .then(res => res.json())
      .then(data => setMensagem(data.message));
  }, []);
  return (
    <div style={{ padding: 50 }}>
      <h1>Bem-vinda ao Instagrow, Corretora!</h1>
      <p>Mensagem do backend: {mensagem}</p>
    </div>
  );
}

export default App;

