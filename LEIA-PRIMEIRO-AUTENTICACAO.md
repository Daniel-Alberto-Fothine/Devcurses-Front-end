# Integração da autenticação DevCurses

Pacote preparado para `Daniel-Alberto-Fothine/Devcurses-Front-end`, com React 19, TypeScript, Vite 8, Tailwind CSS 4 e React Router DOM 7.

## Instalação
1. Faz um commit ou cópia de segurança.
2. Extrai o ZIP na raiz do projeto (onde está `package.json`).
3. Substitui `src/App.tsx` pelo ficheiro incluído. Ele mantém a Home em `/` e adiciona `/login` e `/cadastro`.
4. Não substituas `package.json`, `src/main.tsx` nem `src/index.css`. Não são necessárias dependências novas.
5. Executa `npm install` e `npm run dev`.

## Pastas criadas
- `src/pages/Authentication/AuthPage.tsx`
- `src/pages/Authentication/auth.css`
- `src/pages/Authentication/components/AuthVisual.tsx`
- `src/pages/Authentication/components/NetworkIntro.tsx`

## Incluído
- Intro de primeira visita (cerca de 2,9 s), que termina antes do formulário aparecer.
- Estado da primeira visita guardado no `localStorage`.
- Painel visual esquerdo diferente entre Login e Cadastro, com transição gradual.
- Foco violeta nos campos; a animação não reage aos campos.
- Formulários responsivos, alternância Login/Cadastro e mostrar/ocultar palavra-passe.
- Respeito por `prefers-reduced-motion`.

## Ainda não é autenticação real
O submit mostra uma mensagem de integração. Ainda não cria utilizadores, inicia sessão, compara confirmação de palavra-passe, envia emails ou recupera palavras-passe. Isso será ligado ao backend e validado no servidor. O monograma “D.” é provisório e não depende do asset atual do logótipo.
