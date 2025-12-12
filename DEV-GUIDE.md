# 🔧 Guia de Desenvolvimento Local vs Produção

## 🎯 Visão Geral

Este projeto funciona em **dois modos**:

### 🏠 Localhost (Desenvolvimento)
- Frontend: Vite dev server (porta 3000)
- Backend: Express server (porta 3001)
- Vite faz proxy de `/api/*` → `http://localhost:3001`

### ☁️ Vercel (Produção)
- Frontend: Build estático servido pela Vercel
- Backend: Serverless Function em `/api/analyze.ts`
- Roteamento automático pela Vercel

---

## 🚀 Desenvolvimento Local

### Opção 1: Ambiente Completo (Recomendado)

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.local.example .env
# Edite .env e adicione sua GEMINI_API_KEY

# 3. Rodar frontend + backend simultaneamente
npm run dev:full
```

Isso inicia:
- ✅ Frontend em `http://localhost:3000`
- ✅ API server em `http://localhost:3001`
- ✅ Proxy automático configurado

### Opção 2: Servidores Separados

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
npm run dev:server
```

### Opção 3: Usando Vercel CLI

```bash
# Instalar Vercel CLI globalmente
npm install -g vercel

# Rodar com ambiente Vercel simulado
vercel dev
```

---

## 📦 Arquivos por Ambiente

### Desenvolvimento Local
```
server.ts           ← Express server (simula serverless function)
.env                ← Variáveis locais (GEMINI_API_KEY)
vite.config.ts      ← Proxy configurado para /api
```

### Produção Vercel
```
api/analyze.ts      ← Vercel Serverless Function
vercel.json         ← Configuração de build e rotas
Environment Vars    ← Configuradas no painel da Vercel
```

---

## 🔐 Variáveis de Ambiente

### Local (.env)
```env
GEMINI_API_KEY=sua_chave_aqui
PORT=3001
```

### Vercel (Painel Web)
```
GEMINI_API_KEY=sua_chave_aqui
```

---

## 🧪 Testar a API

### Localhost
```bash
curl -X POST http://localhost:3001/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "user": {"login": "test", "name": "Test", "bio": "Dev"},
    "stats": {"totalPRs": 50, "mergedPRs": 45, "totalIssues": 10, "totalReviews": 20, "languages": {"TypeScript": 5}},
    "topRepos": [{"name": "repo1", "language": "TypeScript"}]
  }'
```

### Vercel (após deploy)
```bash
curl -X POST https://seu-projeto.vercel.app/api/analyze \
  -H "Content-Type: application/json" \
  -d '{ ... }'
```

---

## 📊 Fluxo de Dados

### Desenvolvimento
```
Browser (localhost:3000)
    ↓ POST /api/analyze
Vite Proxy
    ↓ redirect to
Express Server (localhost:3001)
    ↓ call
Google Gemini API
```

### Produção
```
Browser (vercel.app)
    ↓ POST /api/analyze
Vercel Edge Network
    ↓ invoke
Serverless Function (api/analyze.ts)
    ↓ call
Google Gemini API
```

---

## 🐛 Troubleshooting

### ❌ Erro: "fetch failed" ou "ECONNREFUSED"
**Causa:** Servidor Express não está rodando

**Solução:**
```bash
npm run dev:server
# ou
npm run dev:full
```

### ❌ Erro: "GEMINI_API_KEY not configured"
**Causa:** Arquivo `.env` não existe ou está vazio

**Solução:**
```bash
cp .env.local.example .env
# Adicione sua chave no arquivo .env
```

### ❌ Erro: "Cannot find module 'express'"
**Causa:** Dependências não instaladas

**Solução:**
```bash
npm install
```

### ❌ Proxy não funciona no localhost
**Causa:** Vite não encontra o servidor Express

**Solução:**
1. Verifique se `server.ts` está rodando na porta 3001
2. Confirme o proxy em `vite.config.ts`
3. Reinicie o Vite: `Ctrl+C` e `npm run dev`

---

## ✅ Checklist de Deploy

### Antes do Deploy
- [ ] Todas as alterações commitadas
- [ ] `.env` **NÃO** está no Git (verificar `.gitignore`)
- [ ] Testar localmente: `npm run dev:full`
- [ ] Build funciona: `npm run build`

### Na Vercel
- [ ] Importar repositório
- [ ] Adicionar `GEMINI_API_KEY` nas Environment Variables
- [ ] Marcar variável para Production + Preview + Development
- [ ] Deploy automático

### Após Deploy
- [ ] Testar endpoint: `https://seu-app.vercel.app/api/analyze`
- [ ] Verificar logs no painel da Vercel
- [ ] Testar a aplicação completa

---

## 💡 Dicas

1. **Use `npm run dev:full`** para desenvolvimento - é mais conveniente
2. **Nunca commite `.env`** - suas chaves ficarão expostas
3. **Vercel CLI** é opcional - útil para testar exatamente como na produção
4. **Serverless Functions** têm limite de execução (10s no plano free)
5. **Logs** das serverless functions ficam no painel da Vercel

---

## 📚 Comandos Rápidos

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Apenas frontend (porta 3000) |
| `npm run dev:server` | Apenas backend API (porta 3001) |
| `npm run dev:full` | Frontend + Backend simultaneamente |
| `npm run build` | Build de produção |
| `vercel dev` | Simula ambiente Vercel localmente |
| `vercel deploy` | Deploy para Vercel |
