# Estratégia ENEM 2026 — Landing Page

Landing page de alta conversão para venda do e-book via PIX manual + Formspree.

---

## 📁 Estrutura do Projeto

```
enem2026/
├── index.html                  # Estrutura HTML da página (apenas marcação)
│
├── css/
│   ├── tokens.css              # Tokens de design: cores, espaçamentos, sombras
│   ├── base.css                # Reset, tipografia global, container, footer
│   ├── components.css          # Componentes reutilizáveis (botões, cards, form...)
│   ├── sections.css            # Layout específico de cada seção
│   ├── animations.css          # Keyframes e classes de animação (fade-in)
│   └── responsive.css          # Breakpoints mobile (≤768px, ≤480px)
│
├── js/
│   ├── animations.js           # IntersectionObserver para fade-in no scroll
│   ├── form.js                 # Feedback de upload e submit do formulário
│   └── ui.js                  # Cópia do PIX e controle da barra flutuante
│
└── assets/
    ├── images/
    │   ├── doll-pointing.png   # Boneca apontando (hero + formulário)
    │   └── doll-thumbs.png     # Boneca com polegar (benefícios + oferta)
    └── fonts/                  # (opcional) fontes locais se não usar CDN
```

---

## 🚀 Como usar

### 1. Adicione suas imagens
Coloque as fotos da boneca em `assets/images/`:
- `doll-pointing.png` — boneca apontando com o dedo
- `doll-thumbs.png`   — boneca com o polegar levantado

### 2. Configure o EmailJS (gratuito · 200 emails/mês)

O formulário usa **EmailJS** para enviar o comprovante como imagem embutida no e-mail, sem precisar de backend.

#### Passo a passo:

**a) Crie a conta**
Acesse [emailjs.com](https://emailjs.com) → Sign Up (grátis).

**b) Crie um Email Service**
`Email Services` → `Add New Service` → escolha Gmail (ou outro) → autorize → anote o **Service ID**.

**c) Crie um Email Template**
`Email Templates` → `Create New Template` → configure assim:

| Campo    | Valor sugerido |
|----------|----------------|
| To Email | seu e-mail real |
| Subject  | `Nova compra – {{from_name}}` |
| Body     | cole o HTML abaixo |

```html
<p><strong>Nome:</strong> {{from_name}}</p>
<p><strong>E-mail:</strong> {{from_email}}</p>
<p><strong>WhatsApp:</strong> {{whatsapp}}</p>
<p><strong>Mensagem:</strong> {{message}}</p>
<hr>
<p><strong>Comprovante de pagamento:</strong></p>
<img src="{{comprovante}}" style="max-width:600px;" alt="Comprovante">
```

Salve e anote o **Template ID**.

**d) Copie sua Public Key**
`Account` → `General` → copie a **Public Key**.

**e) Cole no código**
Abra `js/form.js` e preencha as três constantes no topo:

```js
const EMAILJS_PUBLIC_KEY  = 'SUA_PUBLIC_KEY_AQUI';
const EMAILJS_SERVICE_ID  = 'SEU_SERVICE_ID_AQUI';
const EMAILJS_TEMPLATE_ID = 'SEU_TEMPLATE_ID_AQUI';
```

### 3. Configure sua chave PIX
No `index.html`, elemento `#pixKey`:
```html
<span class="pix-box__key" id="pixKey">estrategiaenem@gmail.com</span>
```
Troque pelo seu e-mail, CPF ou chave aleatória real.

### 4. Deploy
Arraste a pasta `enem2026/` inteira para a **Vercel** ou **Netlify**.
Nenhuma dependência de build — é HTML/CSS/JS puro.

---

## 🎨 Personalização

### Cores
Edite apenas `css/tokens.css` para rethemear tudo de uma vez:
```css
--color-pink:      #ffb8e4;
--color-yellow:    #ffde59;
--color-brown:     #402011;
```

### Fontes
A fonte de título é **Gliker** (carregada via Bunny Fonts CDN).
Fonte do body: **Poppins** (Google Fonts).

---

## 🔧 Fluxo de venda manual

1. Aluno acessa a página e faz PIX de **R$15,00**.
2. Preenche o formulário com nome, e-mail e comprovante.
3. Formspree envia um e-mail para você com os dados + link do comprovante.
4. Você valida o pagamento no app do banco.
5. Responde o e-mail do aluno com o **PDF em anexo**.
