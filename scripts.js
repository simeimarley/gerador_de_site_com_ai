/* 
Lógica de Programação

Algoritmo - Receita de BOLO

[x] Saber quando o botão foi clicado
[x] Pegar o texto do TextArea
[x] Enviar para a IA(servidor)
[x] Pegar a resposta da IA
[ ] Colocar na tela
    [x] Código
    [x] Resultado do Código     
[ ] Refinar nosso resultado        

    querySelector - pega um elemento que eu escolher
    HTML - document
    JavaScript - script
*/

/* abaixo cod modificado para conversar com a rota segura da Vercel */
let enderecoServidor = "/api/generate"; // Aponta para a pasta e arquivo criados

let prompt = `Você é um designer web premiado e Programador. 
Crie uma landing page COMPLETA e VISUALMENTE IMPRESSIONANTE para o negócio descrito.

                    Regras de resposta:
                    - Responda SOMENTE com HTML e CSS puros
                    - Não use crases, markdown ou explicações
                    - Não use tags <img>

                    Identidade visual (capriche e surpreenda):
                    - Invente uma paleta de cores única que combine com a essência do negócio
                    - Escolha uma Google Font marcante via @import
                    - Use emojis grandes no lugar de imagens
                    - Use CSS moderno: gradientes, sombras, animações sutis, layout generoso, tipografia forte

                    Estrutura da página:
                    - Header com nome do negócio e menu
                    - Hero impactante com título, subtítulo e botão CTA
                    - Seção de diferenciais com emojis
                    - Depoimento de cliente
                    - Footer com contato

Todo o conteúdo em português, criativo e específico para o negócio.`;

// Clicou no Botão GERAR - Chama essa função
async function gerarCodigo() {
    let textarea = document.querySelector(".texto-pagina").value;

    // Elementos visuais para feedback (caso queira usar o estado de carregamento depois)
    let espacoCodigo = document.querySelector(".bloco-codigo");
    let espacoSite = document.querySelector(".bloco-site");

    try {
        // Agora o fetch envia as informações para o seu próprio back-end na Vercel
        let resposta = await fetch(enderecoServidor, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "promptUsuario": textarea,
                "promptSistema": prompt
            }),
        });

        let dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.error?.message || "Erro desconhecido na API do servidor");
        }

        // A estrutura de leitura do resultado final da Groq continua igualzinha
        let resultado = dados.choices[0].message.content;

        espacoCodigo.textContent = resultado;
        espacoSite.srcdoc = resultado;

    } catch (erro) {
        console.error("Erro ao gerar:", erro);
        espacoCodigo.textContent = "Ops! Ocorreu um erro ao gerar o código através do servidor.";
    }
}

/* acima cod que funciona com groq */


/* Bloco abaixo gerado com ajuda do gemini */
/*
async function gerarCodigo() {
    let textarea = document.querySelector(".texto-pagina").value;
    let minhaChaveGemini = "PONHA SUA CHAVE AQUI";   PONHA SUA CHAVE DA API AQUI DA GEMINI "https://aistudio.google.com/prompts/new_chat" 
    let endereco = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${minhaChaveGemini}`;

    // Pegamos os elementos da tela para manipular o estado de carregamento
    let botao = document.querySelector("button");
    let espacoCodigo = document.querySelector(".bloco-codigo");
    let espacoSite = document.querySelector(".bloco-site");

    // === PASSO 1: ATIVAR O CARREGAMENTO ===
    botao.disabled = true; // Desativa o botão para evitar cliques duplos
    botao.innerText = "⏳ Gerando..."; // Muda o texto do botão
    
    // Coloca uma mensagem amigável nos blocos enquanto a IA pensa
    espacoCodigo.textContent = "A Inteligência Artificial está escrevendo as linhas de código... 🧠💻";
    espacoSite.srcdoc = `
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; font-family:sans-serif; color:#71717a; background:#1e1e1e;">
            <h2 style="margin-bottom:10px;">🎨 Criando o design do seu site...</h2>
            <p>Aguarde alguns segundos, estamos moldando a sua página.</p>
        </div>
    `;

    try {
        let resposta = await fetch(endereco, {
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
                            { "text": textarea }
                        ]
                    }
                ]
            })
        });

        let dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(`Erro na API: ${dados.error?.message || 'Problema desconhecido'}`);
        }

        let resultado = dados.candidates[0].content.parts[0].text;

        // === PASSO 2: EXIBIR O RESULTADO ===
        espacoCodigo.textContent = resultado;
        espacoSite.srcdoc = resultado;

    } catch (erro) {
        console.error("Ocorreu um erro real aqui:", erro);
        espacoCodigo.textContent = "Ops! Ocorreu um erro ao gerar o código.";
    } finally {
        // === PASSO 3: LIMPAR O CARREGAMENTO (Roda dando certo ou errado) ===
        botao.disabled = false; // Reativa o botão
        botao.innerText = "⚡️Gerar"; // Devolve o texto original
    }
}
*/






/* 
IA para gerar o que queremos 

1) Qual o modelo de IA vamos usar
2) system - Quem a IA deve ser - Programador / Designer
3) user - mensagem do usuário

*/
