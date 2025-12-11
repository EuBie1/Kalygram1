# Guia de Deploy para Vercel

## Passos para fazer o deploy:

### 1. Preparar o repositório no GitHub

```bash
git init
git add .
git commit -m "Initial commit - Kalygram"
git branch -M main
git remote add origin SEU_REPOSITORIO_GITHUB
git push -u origin main
```

### 2. Conectar com a Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com sua conta GitHub
3. Clique em "Add New Project"
4. Selecione o repositório do Kalygram
5. A Vercel detectará automaticamente que é um projeto Vite
6. As configurações já estão no `vercel.json`
7. Clique em "Deploy"

### 3. Configurações automáticas

O arquivo `vercel.json` já está configurado com:
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Rewrites para SPA (Single Page Application)

### 4. Variáveis de ambiente (se necessário)

Se no futuro você precisar de variáveis de ambiente:
1. Vá em Settings > Environment Variables
2. Adicione as variáveis necessárias

## Problemas comuns:

### Build falha
- Verifique se todas as dependências estão no `package.json`
- Execute `npm install` localmente para testar

### Página em branco após deploy
- Verifique se o `vercel.json` tem os rewrites corretos
- Certifique-se de que os assets estão na pasta `public`

### Rotas não funcionam
- O `vercel.json` já tem os rewrites configurados para SPA
- Todas as rotas redirecionam para `index.html`

