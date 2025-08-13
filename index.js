const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

// SUA API KEY fixa para facilitar neste momento (não expor publicamente!)
const GOOGLE_API_KEY = 'AIzaSyCravvakc2Jz6Y2gaAQ5p3NxZnZ2snrwa4';

// TESTE BÁSICO
app.get('/api', (req, res) => {
  res.json({ message: 'API do Instagrow funcionando!', googleApiKey: GOOGLE_API_KEY });
});

// 1. Google Maps: Geocoding (endereço → latitude/longitude)
app.get('/api/maps/geocode', async (req, res) => {
  const endereco = req.query.address || 'Avenida Paulista, São Paulo, Brasil';
  try {
    const response = await axios.get(
      'https://maps.googleapis.com/maps/api/geocode/json',
      {
        params: {
          address: endereco,
          key: GOOGLE_API_KEY
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao consultar o Google Maps (Geocode)' });
  }
});

// 2. Google Places: Lugares próximos
app.get('/api/places/nearby', async (req, res) => {
  const { lat, lng, type } = req.query;
  try {
    const response = await axios.get(
      'https://maps.googleapis.com/maps/api/place/nearbysearch/json',
      {
        params: {
          location: `${lat},${lng}`,
          radius: 1500,
          type: type || 'restaurant',
          key: GOOGLE_API_KEY
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao consultar Google Places' });
  }
});

// 3. YouTube Data API: Buscar vídeos
app.get('/api/youtube/search', async (req, res) => {
  const query = req.query.q || 'marketing digital';
  try {
    const response = await axios.get(
      'https://www.googleapis.com/youtube/v3/search',
      {
        params: {
          part: 'snippet',
          q: query,
          maxResults: 5,
          key: GOOGLE_API_KEY
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao consultar YouTube Data API' });
  }
});

// 4. Google Cloud Translation
app.get('/api/translate', async (req, res) => {
  const { text, target } = req.query;
  if (!text || !target) {
    return res.status(400).json({ error: 'Enviar "text" e "target" (pt, en, es, etc)' });
  }
  try {
    const response = await axios.post(
      'https://translation.googleapis.com/language/translate/v2',
      {},
      {
        params: {
          q: text,
          target: target,
          key: GOOGLE_API_KEY
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao consultar Google Cloud Translation' });
  }
});

// Inicialização do servidor
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}!`);
});
