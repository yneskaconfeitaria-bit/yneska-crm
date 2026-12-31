# Painel da Y.A Confeitaria (GitHub Pages + Firebase)

Versão do painel que abre por um link e guarda os dados no Firestore. Só entra quem tem login, e só as contas liberadas nas regras leem ou gravam dados. O código não tem nenhum dado de cliente, então pode ficar num repositório público.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| index.html | O painel (mesmas abas da versão do claude.ai) com a tela de login |
| app.js | Login e ligação com o Firestore (Firebase 13.5.1 empacotado, não depende de CDN) |
| config.js | Onde se cola a configuração do app web do Firebase |
| firestore.rules | Regras de segurança, para colar no Console do Firebase |
| manifest.webmanifest, icon.svg, icon-192.png, icon-512.png | Ícone e nome quando instalado na tela do celular |
| app.src.js | Fonte do app.js, só para quem for alterar o login |

## Passo a passo

### 1. Firebase: login
1. Console do Firebase > Authentication > Método de login > **E-mail/senha** > Ativar > Salvar.
2. Authentication > Usuários > **Adicionar usuário**: crie a conta do Sírio e a da Yneska (e-mail e uma senha provisória).
3. Copie o **UID** de cada um (coluna "UID do usuário").
4. Opcional, recomendado: Authentication > Configurações > Ações do usuário > desmarque **Ativar criação (inscrição)**, para ninguém criar conta sozinho.

### 2. Firebase: regras do banco
1. Abra `firestore.rules`, troque `UID_DO_SIRIO` e `UID_DA_YNESKA` pelos UIDs do passo anterior.
2. Firestore Database > **Regras** > apague o que tem lá, cole o conteúdo do arquivo > **Publicar**.

### 3. Firebase: configuração do app web
1. Configurações do projeto (engrenagem) > Geral > Seus apps > ícone **</>** (Web) > apelido "painel" > Registrar (sem Hosting).
2. Copie os valores de `firebaseConfig` para o `config.js`, no lugar de cada `COLE_AQUI`.

### 4. GitHub Pages
1. Crie um repositório público (ex.: `painel-ya`) e envie todos os arquivos desta pasta para a raiz.
2. Settings > Pages > Source: **Deploy from a branch** > Branch `main`, pasta `/ (root)` > Save.
3. Em 1 a 2 minutos o link fica `https://SEU-USUARIO.github.io/painel-ya/`.
4. No Firebase: Authentication > Configurações > **Domínios autorizados** > Adicionar `SEU-USUARIO.github.io`.

### 5. Entregar para a Yneska
Mande o link, o e-mail e a senha provisória. No primeiro acesso ela pode tocar em "Esqueci a senha" para criar a dela. Depois, no menu **Mais > Pôr na tela do celular**, ela instala como app.

## Bom saber
- Funciona sem internet por alguns momentos (na feira, por exemplo): o que ela registrar fica no celular e sobe quando a conexão voltar.
- O plano grátis (Spark) aguenta com folga uma confeitaria: 50 mil leituras e 20 mil gravações por dia.
- O banco começa vazio. Os dados de exemplo do painel do claude.ai não vêm junto.
- Para liberar outra pessoa: crie a conta no Authentication e acrescente o UID dela nas regras.

## Ao publicar mudança no app.js
Troque a versão no fim do index.html (`app.js?v=...`) a cada mudança no app.js, para o navegador não misturar um index.html novo com um app.js antigo guardado no cache.
