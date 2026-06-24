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
/* Bloco modificado para rodar o Gemini de forma segura via Vercel */
/*
async function gerarCodigo() {
    let textarea = document.querySelector(".texto-pagina").value;
    
    // Aponta para a nova rota segura que criamos para o Gemini
    let enderecoServidor = "/api/generateGemini"; 

    // Elementos da tela para manipular o estado de carregamento
    let botao = document.querySelector("button");
    let espacoCodigo = document.querySelector(".bloco-codigo");
    let espacoSite = document.querySelector(".bloco-site");

    // === PASSO 1: ATIVAR O CARREGAMENTO ===
    botao.disabled = true; 
    botao.innerText = "⏳ Gerando..."; 
    
    espacoCodigo.textContent = "A Inteligência Artificial está escrevendo as linhas de código... 🧠💻";
    espacoSite.srcdoc = `
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; font-family:sans-serif; color:#71717a; background:#1e1e1e;">
            <h2 style="margin-bottom:10px;">🎨 Criando o design do seu site...</h2>
            <p>Aguarde alguns segundos, estamos moldando a sua página.</p>
        </div>
    `;

    try {
        // Envia os dados para o seu próprio servidor na Vercel
        let resposta = await fetch(enderecoServidor, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "promptUsuario": textarea
            })
        });

        let dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(`Erro na API: ${dados.error?.message || 'Problema desconhecido'}`);
        }

        // A leitura dos dados que vêm do back-end continua igual ao padrão do Gemini
        let resultado = dados.candidates[0].content.parts[0].text;

        // === PASSO 2: EXIBIR O RESULTADO ===
        espacoCodigo.textContent = resultado;
        espacoSite.srcdoc = resultado;

    } catch (erro) {
        console.error("Ocorreu um erro real aqui:", erro);
        espacoCodigo.textContent = "Ops! Ocorreu um erro ao gerar o código através do servidor.";
    } finally {
        // === PASSO 3: LIMPAR O CARREGAMENTO ===
        botao.disabled = false; 
        botao.innerText = "⚡️Gerar"; 
    }
}
*/






/* 
IA para gerar o que queremos 

1) Qual o modelo de IA vamos usar
2) system - Quem a IA deve ser - Programador / Designer
3) user - mensagem do usuário

*/
