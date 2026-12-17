# Teach.me

Aplicação de estudos com IA que simula uma entrevista de emprego: você escolhe um tema, a IA faz a pergunta, você responde e recebe um feedback simples e objetivo.

O projeto foi desenvolvido como estudo de integração com API de IA, primeiro com a API da OpenAI e depois migrado para a API do Gemini. A interface é uma página única com fluxo em etapas: escolha do tema, pergunta, resposta e feedback.

## 📸 Capturas de tela

Tela inicial, escolha do tema:

![Tela inicial do Teach.me](docs/screenshots/tela-inicial.png)

Pergunta gerada pela IA e campo de resposta:

![Pergunta da entrevista](docs/screenshots/pergunta.png)

Feedback da IA sobre a resposta:

![Feedback do Teach.me](docs/screenshots/feedback.png)

## ✨ Funcionalidades

- Tópicos sugeridos de estudo (HTML, CSS, JavaScript e TypeScript)
- Campo livre para digitar qualquer tema
- Pergunta de entrevista gerada pela IA a partir do tema
- Feedback da IA sobre a resposta enviada
- Histórico de temas estudados salvo no navegador
- Indicador de carregamento enquanto a IA responde
- Respostas da IA renderizadas em Markdown
- Botão para estudar um novo tópico ao final

## 🛠️ Tecnologias

- React 18 com TypeScript
- Vite
- API do Gemini, pelo SDK `@google/genai`
- CSS puro
- `react-markdown` para renderizar as respostas
- `react-loader-spinner` para o indicador de carregamento
- localStorage para o histórico de temas

## 💻 Como executar

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/raulztvieira/teach-me.git
cd teach-me
npm install
```

Crie um arquivo `.env` na raiz do projeto com a sua própria chave da API do Gemini:

```bash
VITE_GEMINI_API_KEY=sua_chave_aqui
```

A chave pode ser criada gratuitamente no Google AI Studio. Nunca compartilhe sua chave nem faça commit do arquivo `.env`.

Depois, rode o projeto:

```bash
npm run dev
```

## 📁 Estrutura do projeto

```text
teach-me/
├── docs/
│   └── screenshots/
├── src/
│   ├── api/
│   │   └── gemini.ts
│   ├── assets/
│   │   └── question.svg
│   ├── components/
│   │   └── ItemSuggestion.tsx
│   ├── storage/
│   │   └── historic.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── LICENSE
└── package.json
```

## 📚 O que foi praticado neste projeto

- Integrar uma API de IA em uma aplicação React
- Migrar a integração da API da OpenAI para a API do Gemini
- Guardar a chave de API em variável de ambiente, fora do código
- Controlar fluxo de telas com estados no React
- Salvar histórico no navegador com localStorage
- Renderizar respostas em Markdown
- Tratar carregamento e erro na chamada da API

## ⚠️ Limitações atuais

É um projeto de estudo: a conversa tem uma pergunta e um feedback por tema, sem continuidade depois disso. A chave de API é lida no navegador a partir da variável de ambiente, então a aplicação foi feita para rodar localmente com a chave de quem está usando, e não como demonstração pública com chave do autor.

## 🔭 Próximas melhorias possíveis

- Permitir várias perguntas em sequência sobre o mesmo tema
- Backend simples para guardar a chave e permitir demonstração pública com limite de uso
- Nível de dificuldade da pergunta
- Histórico com as respostas e feedbacks anteriores

## 👤 Autor

Desenvolvido por **Raul Vieira Gonçalves** como projeto de estudo e portfólio de frontend.

💼 LinkedIn: https://www.linkedin.com/in/raul-vieira-goncalves

## 🎨 Créditos dos assets

O ícone em `src/assets/` veio do material de estudo usado no desenvolvimento deste projeto. Os direitos pertencem aos respectivos autores.

## 📄 Licença

O código deste projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes. O ícone em `src/assets/` não está coberto pela licença MIT.
