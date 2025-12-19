# 📱 Como Instalar o Impostor como App

O Impostor é uma **Progressive Web App (PWA)** e pode ser instalado como uma aplicação nativa no teu dispositivo.

## 📲 Android (Chrome / Edge / Samsung Internet)

1. Abre o jogo no navegador
2. Toca no menu (⋮) no canto superior direito
3. Seleciona **"Adicionar ao ecrã principal"** ou **"Instalar aplicação"**
4. Confirma a instalação
5. O ícone do Impostor aparecerá no teu ecrã principal! 🎉

## 🍎 iOS / iPadOS (Safari)

1. Abre o jogo no **Safari** (tem de ser o Safari, não Chrome)
2. Toca no botão **Partilhar** (□↑) na barra inferior
3. Desliza para baixo e seleciona **"Adicionar ao Ecrã Principal"**
4. Edita o nome se quiseres e toca em **"Adicionar"**
5. O ícone do Impostor aparecerá no teu ecrã principal! 🎉

## 💻 Desktop (Chrome / Edge / Brave)

1. Abre o jogo no navegador
2. Procura o ícone de instalação (⊕ ou 💻) na barra de endereço
3. Clica em **"Instalar"**
4. A app abrirá numa janela própria!

## ✨ Vantagens da PWA

- ✅ **Funciona offline** (depois da primeira visita)
- ✅ **Ecrã completo** (sem barra do navegador)
- ✅ **Ícone no ecrã principal** (como app nativa)
- ✅ **Rápido e leve** (não ocupa muito espaço)
- ✅ **Atualizações automáticas** (sempre a última versão)

## 🔧 Para Developers

### Build para Produção

```bash
npm run build
npm start
```

### Deploy

A PWA funciona melhor com **HTTPS**. Recomendações:

- **Vercel** (recomendado, grátis, HTTPS automático)
- **Netlify** (grátis, HTTPS automático)
- **GitHub Pages** (grátis, HTTPS automático)

### Testar PWA Localmente

```bash
# Build
npm run build

# Serve com HTTPS (necessário para PWA)
npx serve@latest out -p 3000 --ssl
```

Depois abre: `https://localhost:3000`

---

**Nota:** A PWA só funciona em **produção** (não em `npm run dev`). Para testar, faz `npm run build` e serve os ficheiros estáticos.

