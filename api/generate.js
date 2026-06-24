export default async function handler(request, response) {
  // Configuração dos cabeçalhos de CORS para evitar problemas de requisição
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

  // Pega o texto do textarea enviado pelo front-end
  const { promptUsuario, promptSistema } = request.body;

  // Acessa a chave oculta configurada no ambiente do Vercel
  // Você vai cadastrar a variável com o nome GROQ_API_KEY lá no painel deles
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return response.status(500).json({ error: 'Chave de API não configurada no servidor.' });
  }

  try {
    const enderecoGroq = "https://api.groq.com/openai/v1/chat/completions";

    const respostaGroq = await fetch(enderecoGroq, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        "model": "llama-3.3-70b-versatile",
        "messages": [
          {
            "role": "user",
            "content": promptUsuario
          },
          {
            "role": "system",
            "content": promptSistema
          }
        ]
      })
    });

    const dados = await respostaGroq.json();

    if (!respostaGroq.ok) {
      return response.status(respostaGroq.status).json(dados);
    }

    // Retorna os dados purinhos que a Groq respondeu de volta para o front-end
    return response.status(200).json(dados);

  } catch (error) {
    return response.status(500).json({ error: 'Erro interno ao conectar com a IA.' });
  }
}