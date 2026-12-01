<div align="center">

# 🦅 Plataforma Web para Gestão de Clubes de Futebol Municipais e de Pequeno Porte

**Site público + painel administrativo + plano Sócio Torcedor + venda de ingressos com QR Code**

![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=node.js&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Sequelize-4479A1?logo=mysql&logoColor=white)
![EJS](https://img.shields.io/badge/Views-EJS-B4CA65)
![Mercado Pago](https://img.shields.io/badge/Pagamentos-Mercado_Pago-00B1EA)
![Testes](https://img.shields.io/badge/Testes-Jest-C21325?logo=jest&logoColor=white)
![TCC](https://img.shields.io/badge/TCC-UNIGRAN_2026-003B73)

</div>

---

## 📌 Sobre o projeto

Trabalho de Conclusão de Curso do curso de **Engenharia de Software** do **Centro Universitário da Grande Dourados (UNIGRAN)**, 2026.

Muitos clubes de futebol municipais e de pequeno porte ainda divulgam notícias por redes sociais e carros de som, vendem ingressos só na hora do jogo e controlam sócios e despesas de forma manual. Esta plataforma centraliza tudo em um único sistema web.

> 🏟️ O **Esporte Clube Águia Negra** é usado como **clube de exemplo** para demonstrar o sistema (identidade visual e dados fictícios). O sistema não foi implantado no clube.

**Autor:** Wilson Luiz de Brito Filho
**Orientador:** Prof. M.Sc. Felipe Pereira Perez

---

## ✨ Funcionalidades

### 🌐 Site público
- Notícias, elenco e informações do estádio
- Criação de conta, login e recuperação de senha por e-mail
- **Planos de Sócio Torcedor** (Ninho, Asas Negras e Voo Supremo) com validade de 30 dias por pagamento, renovação e lembrete de vencimento por e-mail
- **Compra de ingressos** com pagamento pelo Mercado Pago e desconto automático para sócios
- **Meus ingressos:** o torcedor recupera o QR Code pelo site

### 🛠️ Painel administrativo
- Dashboard com indicadores do mês
- Gestão de usuários e níveis de acesso, sócios, ingressos, notícias e elenco
- Registro de despesas do clube por categoria
- Relatórios financeiros e de vendas, com exportação em PDF

### 🎟️ Portaria
- Conferência de ingressos por **leitura de QR Code** (câmera) ou **busca por CPF**
- Cada QR Code só pode ser usado uma vez

---

## 👥 Perfis de acesso

| Perfil | O que pode fazer |
|---|---|
| **Visitante** | Navegar pelo site público, criar conta e entrar |
| **Torcedor (comum ou sócio)** | Assinar plano e comprar ingressos; sócios recebem desconto |
| **Portaria** | Acessar somente a tela de checagem de ingressos |
| **Administrador** | Acessar todo o painel administrativo |

---

## 🧰 Tecnologias

| Camada | Tecnologias |
|---|---|
| **Back-end** | Node.js, Express 5 |
| **Banco de dados** | MySQL com Sequelize (ORM) |
| **Front-end** | EJS (renderizado no servidor), HTML, CSS e JavaScript |
| **Autenticação** | JWT em cookie `httpOnly`, bcrypt |
| **Pagamentos** | Mercado Pago (Checkout Pro) |
| **QR Code e e-mail** | qrcode, html5-qrcode, Nodemailer |
| **Testes** | Jest e Supertest |

---

## 🚀 Como executar

### Pré-requisitos
- [Node.js](https://nodejs.org/)
- MySQL em execução com um banco criado
- Conta de desenvolvedor no Mercado Pago (credenciais de teste)
- Um túnel público (por exemplo, [ngrok](https://ngrok.com/)) para receber o webhook do Mercado Pago em ambiente local

### Passo a passo

```bash
# 1. Clonar o repositório
git clone <URL-DO-REPOSITORIO>
cd <PASTA-DO-PROJETO>

# 2. Instalar as dependências
npm install

# 3. Criar o arquivo .env (veja a tabela abaixo)

# 4. Popular um banco vazio (admin, sócio de teste, notícias, elenco e despesas)
node seed.js

# 5. Iniciar o servidor
npm run dev        # com reinício automático (nodemon)
# ou
node app.js
```

O servidor sobe em `http://localhost:3000` (ou na porta definida em `PORT`).

### Variáveis de ambiente (`.env`)

| Variável | Obrigatória | Descrição |
|---|:---:|---|
| `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT` | ✅ | Conexão com o MySQL |
| `JWT_SECRET` | ✅ | Chave de assinatura da sessão |
| `MP_ACCESS_TOKEN` | ✅ | Access token do Mercado Pago |
| `MP_PUBLIC_KEY` | ✅ | Public key do Mercado Pago |
| `APP_URL` | ✅ | URL pública (túnel) usada no retorno do pagamento, no webhook e no link de recuperação de senha |
| `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS`, `MAIL_FROM` | — | Envio de e-mails. Sem eles o envio é pulado, com aviso no console |
| `MP_WEBHOOK_SECRET` | — | Assinatura secreta do webhook do Mercado Pago |
| `PORT` | — | Porta do servidor (padrão 3000) |
| `NODE_ENV` | — | Use `production` para ativar o cookie seguro |
| `SEED_ADMIN_SENHA`, `SEED_SOCIO_SENHA` | — | Senhas do seed; se omitidas, são geradas e exibidas no console |

> ⚠️ **Nunca** envie o arquivo `.env` para o repositório.

### Webhook do Mercado Pago
No painel do Mercado Pago, em **Webhooks**, ative o evento **Pagamentos** apontando para:

```
<APP_URL>/pagamento/webhook
```

---

## 🧪 Testes

```bash
npm test                              # todos os testes (não precisam de banco)
npx jest tests/pagamento.test.js      # um arquivo
npx jest -t "aviso duplicado"         # um teste pelo nome
```

Os testes cobrem validação de cadastro e CPF, limites de login, validade do plano, sessão, webhook de pagamento (idempotência, estorno, estoque), checagem de ingressos e proteções do servidor (CSRF, cabeçalhos, 404).

---

## 🏗️ Estrutura do projeto

```
├── app.js                  # Configuração do Express e inicialização
├── seed.js                 # Dados iniciais
├── src/
│   ├── config/             # Ambiente, planos e status de pagamento
│   ├── controllers/        # Regras de cada módulo
│   ├── middlewares/        # Autenticação e proteção de origem (CSRF)
│   ├── models/             # Models Sequelize
│   ├── routes/             # Rotas públicas, de auth, pagamento e admin
│   ├── utils/              # E-mail, QR Code, validade do plano, limites etc.
│   ├── views/              # Páginas EJS
│   └── public/             # CSS, JavaScript e imagens
└── tests/                  # Testes automatizados (Jest)
```

---

## 🔒 Segurança

- Sessão por **JWT** com validade de 8 horas; trocar a senha encerra todas as sessões abertas
- Senhas com **bcrypt**
- Proteção contra **CSRF** (bloqueio de POST de outro domínio + cookie `sameSite`)
- **Limite de tentativas** em login, cadastro, recuperação de senha e pedidos de pagamento
- Webhook com tratamento de **pagamento duplicado**, **valor divergente** e **estorno**
- Mensagens de erro sem detalhes internos

---

## ⚠️ Limitações conhecidas

- O plano **não tem cobrança automática**: cada pagamento vale 30 dias e o sócio renova manualmente (com lembrete por e-mail)
- O cadastro **não verifica o e-mail** do usuário
- O sistema atende a **um clube por instalação** (não é multiclube)

---

## 📄 Documentação

O texto completo do trabalho, com requisitos, casos de uso, modelagem, manual do usuário e avaliação de usabilidade, está no documento do TCC.

---

<div align="center">

Feito para o TCC de Engenharia de Software · UNIGRAN · Dourados, 2026

</div>
