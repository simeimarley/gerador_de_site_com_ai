export default async function handler(request, response) {
  // Configuração dos cabeçalhos de CORS
  response.setHeader('Access-Control-Allow-Credentials', true);
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  response.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  // Permite apenas requisições do tipo POST
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Método não permitido' });
  }

  // Pega o texto que o usuário digitou no textarea do front-end
  const { promptUsuario } = request.body;

  // Pega a chave que configuraremos no painel da Vercel
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return response.status(500).json({ error: 'Chave de API do Gemini não configurada no servidor.' });
  }

  try {
    // Endereço oficial da API do Gemini passando a chave de forma segura
    const enderecoGemini = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const respostaGemini = await fetch(enderecoGemini, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "systemInstruction": {
          "parts": [
            { "text": `Você é um Programador expert em criar sites modernos, elegantes e TOTALMENTE RESPONSIVOS (mobile-friendly). Você recebe um tema de negócio e cria uma página completa usando HTML e CSS. Regras obrigatórias: 1) Não use arquivos externos de CSS, escreva todo o CSS dentro de uma tag <style> no <head> do HTML. 2) Certifique-se de incluir a tag <meta name="viewport" content="width=device-width, initial-scale=1.0"> no <head>. 3) O layout deve ser fluido, usando Flexbox e Media Queries (@media) no CSS para que o site fique perfeito tanto em computadores quanto em telas de celulares. 4) Use emojis de forma inteligente nos títulos e botões. 5) Para as imagens (tags <img>), use o serviço LoremFlickr no formato: 'https://loremflickr.com/800/500/palavra-em-ingles'. 6) Responda APENAS com o código HTML puro, sem explicações e sem markdown.` }
          ]
        },
        "contents": [
          {
            "parts": [
              { "text": promptUsuario }
            ]
          }
        ]
      })
    });

    const dados = await respostaGemini.json();

    if (!respostaGemini.ok) {
      return response.status(respostaGemini.status).json(dados);
    }

    // Devolve a estrutura de dados do Gemini para o front-end
    return response.status(200).json(dados);

  } catch (error) {
    return response.status(500).json({ error: 'Erro interno ao conectar com a API do Gemini.' });
  }
}