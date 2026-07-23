# BioSafe Pest — Landing Page

Landing page em React (Vite) para conversão de leads industriais da BioSafe Pest.

## Como rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Contato / WhatsApp

Atualize o número e os dados em `src/data.js`:

- `WHATSAPP_NUMBER`
- `CONTACT.phone`
- `CONTACT.email`
- `CONTACT.address`

## API do formulário

O formulário de orçamento envia `POST` para a API (`biosafe-api`).

Crie `.env` (ou `.env.local`) com:

```bash
VITE_API_URL=http://localhost:3000
```

Em produção (Amplify), defina `VITE_API_URL` em **Hosting → Environment variables** (ex.: `https://xxxx.execute-api.us-east-1.amazonaws.com/dev`) e **dispare um novo build** — o Vite embute a variável no bundle. O `amplify.yml` grava `.env.production` na build para garantir isso.
