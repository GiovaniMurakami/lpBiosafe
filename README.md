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

Em produção, use a URL do API Gateway após o deploy do `biosafe-api`.
