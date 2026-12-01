# 🧺 Lavanderia Ville de France — Website Institucional Estático

[![HTML5](https://img.shields.io/badge/HTML5-Sem%C3%A2ntico-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Design%20System-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla%20ES5%2FES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://pages.github.com/)
[![Schema.org](https://img.shields.io/badge/SEO-JSON--LD%20Schema.org-0A7E5C?style=for-the-badge&logo=googlesearchconsole&logoColor=white)](https://schema.org/DryCleaningOrLaundry)
[![Google Antigravity](https://img.shields.io/badge/Desenvolvido%20com-Google%20Antigravity-4285F4?style=for-the-badge&logo=google&logoColor=white)](#desenvolvimento-com-google-antigravity)

> 🌐 **Idiomas / Languages:** [🇧🇷 Português do Brasil (Guia Completo)](#-1-apresentação-do-projeto) | [🇺🇸 English Summary](#-english-summary--technical-overview)
>
> 📄 **Documentação de SEO complementar:** consulte [`SEO.md`](./SEO.md) para a matriz de palavras-chave, titles, meta descriptions, estratégia de links internos e checklist do Google Search Console / Google Perfil da Empresa.

---

## 📑 Índice

1. [Apresentação do Projeto](#-1-apresentação-do-projeto)
2. [Desenvolvimento com Google Antigravity](#-2-desenvolvimento-com-google-antigravity)
3. [Tecnologias Utilizadas](#-3-tecnologias-utilizadas)
4. [Estrutura Completa de Diretórios](#-4-estrutura-completa-de-diretórios)
5. [Como Executar Localmente](#-5-como-executar-localmente)
6. [Como Editar Conteúdos](#-6-como-editar-conteúdos)
7. [Como Alterar Dados da Empresa](#-7-como-alterar-dados-da-empresa)
8. [Como Adicionar Imagens](#-8-como-adicionar-imagens)
9. [Como Adicionar Novos Serviços](#-9-como-adicionar-novos-serviços)
10. [Como Atualizar Links de WhatsApp e Mensagens Pré-Preenchidas](#-10-como-atualizar-links-de-whatsapp-e-mensagens-pré-preenchidas)
11. [Atributos `data-*` de Métricas e Integrações Futuras (GA4, GSC, GTM, Meta Pixel, Google Ads)](#-11-atributos-data--de-métricas-e-integrações-futuras)
12. [Como Publicar no GitHub Pages](#-12-como-publicar-no-github-pages)
13. [Informações Pendentes de Confirmação pelo Cliente](#-13-informações-pendentes-de-confirmação-pelo-cliente)
14. [English Summary — Technical Overview](#-english-summary--technical-overview)

---

## 🏠 1. Apresentação do Projeto

Este repositório contém o código-fonte do site institucional da **Lavanderia Ville de France**, localizada em **Ourinhos – SP** (com atendimento em **Ourinhos e região**), sob domínio oficial [`https://lavanderiaemourinhos.com.br/`](https://lavanderiaemourinhos.com.br/).

### Escopo Comercial Coberto
- **Públicos atendidos:** residências (pessoas físicas) e empresas (pessoas jurídicas).
- **Modalidades:** atendimento por **serviço avulso** e **planos mensais** (residenciais e empresariais).
- **Serviços dedicados (7 páginas individuais + catálogo unificado):**
  1. Lavagem de roupas (`/lavagem-de-roupas/`)
  2. Lavanderia empresarial (`/lavanderia-empresarial/`)
  3. Limpeza e higienização de tapetes (`/limpeza-de-tapetes/`)
  4. Limpeza, higienização, manutenção e reparos de cortinas e limpeza de persianas (`/limpeza-de-cortinas/`)
  5. Higienização de sofás e estofados (`/higienizacao-de-estofados/`)
  6. Lavagem de tênis e calçados (`/lavagem-de-calcados/`)
  7. Lavagem de edredons e cobertores (`/lavagem-de-edredons/`)
- **Política comercial de orçamento:** o site **não divulga tabela fixa de preços**. Todo orçamento é personalizado conforme o tipo de peça, material, estado de conservação e frequência, com conversão principal direta via **WhatsApp `(14) 99852-1062`**.
- **Transparência institucional:** exibe dados reais da empresa (CNPJ `66.168.656/0001-26`, responsável **Danilo**, endereço no Residencial Ville de France e página dedicada de Política de Privacidade).

---

## 🤖 2. Desenvolvimento com Google Antigravity

Este projeto foi planejado, implementado, otimizado e auditado utilizando o **Google Antigravity** com orquestração multiagente e Skill Packs especializados para garantir qualidade de engenharia, SEO local rigoroso, acessibilidade WCAG e segurança estática.

### Agentes de IA Utilizados
| Agente | Papel no Projeto |
| :--- | :--- |
| **`orchestrator`** | Coordenação entre frentes de planejamento, frontend, SEO, QA e validação visual. |
| **`project-planner`** | Arquitetura da informação, mapa de 15 rotas e plano técnico de implementação (`/documentation/plano-implementacao.md`). |
| **`frontend-specialist`** | Construção do design system em CSS3, páginas HTML5 semânticas, responsividade mobile-first e Vanilla JS acessível. |
| **`seo-specialist`** | SEO local para Ourinhos – SP, titles/meta descriptions exclusivos, dados estruturados JSON-LD, `sitemap.xml`, `robots.txt` e `SEO.md`. |
| **`test-engineer`** | Auditorias automatizadas de segurança, SEO, UX, acessibilidade, links internos/externos, JSON-LD e documentação técnica (`README.md`). |
| **`browser`** | Inspeção visual em navegador real (desktop e mobile), validação de fluxos de interação, menus, FAQ e formulário de WhatsApp. |

### Skill Packs Utilizados
- `@frontend-design` — identidade visual limpa, hierarquia tipográfica, contraste e responsividade.
- `@seo-fundamentals` — arquitetura semântica, canonicals, Schema.org e E-E-A-T local.
- `@clean-code` — código legível, comentado em português e livre de over-engineering.
- `@plan-writing` — planejamento estruturado de entregáveis e critérios de aceite.
- `@brainstorming` — definição de posicionamento comercial, fluxos de conversão e restrições de conteúdo.
- `@vulnerability-scanner` — análise estática de segurança (segredos, padrões perigosos, links externos seguros).
- `@webapp-testing` — validação automatizada de rotas, metadados, acessibilidade e conformidade.
- `@documentation-templates` — padronização da documentação técnica bilíngue.

---

## 🛠️ 3. Tecnologias Utilizadas

Projeto **100% estático**, projetado especificamente para hospedagem direta no **GitHub Pages**, **sem frameworks, sem Node build, sem bundlers e sem backend**:

- **HTML5 Semântico:** `header`, `nav`, `main`, `section`, `article`, `footer`, breadcrumbs acessíveis, skip-link `#main-content` e hierarquia única de `<h1>`.
- **CSS3 Puro (`assets/css/style.css`):** sistema de tokens via Custom Properties (`:root`), CSS Grid e Flexbox, layout *mobile-first*, suporte a `prefers-reduced-motion` e estados visíveis de `:focus-visible`.
- **Vanilla JavaScript (`assets/js/main.js`):** script único (~340 linhas), sem dependências externas, responsável por:
  - Dropdown desktop acessível (mouse, teclado `ArrowDown`/`ESC`, fechamento por clique externo/foco).
  - Menu mobile (*drawer*) com submenu expansível de serviços e tecla `ESC`.
  - Accordion de perguntas frequentes (FAQ) com progressão segura (`js-enabled`).
  - Formulário de orçamento em `/contato/` integrado ao WhatsApp via `encodeURIComponent` (sem manipulação insegura com `innerHTML` e sem falso envio de backend).
  - Atualização automática do ano de copyright no rodapé.
- **Ícones SVG Inline:** zero dependência de bibliotecas de ícones de terceiros, mantendo excelente desempenho e controle total de cor/acessibilidade (`aria-hidden="true"`).
- **JSON-LD (Schema.org):** grafo estruturado (`@graph`) com `DryCleaningOrLaundry`, `WebSite`, `WebPage`, `Service` e `BreadcrumbList`.
- **Tipografia & Mídia:** Google Fonts (`Plus Jakarta Sans` + `DM Sans`) com `preconnect` e `display=swap`; logo otimizada em WebP (`160px` e `512px`) com fallback para PNG original, pacote completo de favicons + `site.webmanifest` e imagem Open Graph `1200x630`.

---

## 📁 4. Estrutura Completa de Diretórios

```text
.
├── CNAME                                    # Domínio personalizado do GitHub Pages (lavanderiaemourinhos.com.br)
├── README.md                                # Documentação técnica bilíngue (fora do sitemap e da navegação)
├── SEO.md                                   # Documentação de SEO local, titles, Schema.org e checklist GSC/GBP
├── robots.txt                               # Diretivas de rastreamento e ponteiro para o sitemap.xml
├── sitemap.xml                              # Mapa XML com as 13 URLs canônicas indexáveis
├── index.html                               # Página inicial (/)
├── 404.html                                 # Página de erro 404 (noindex, follow)
├── sobre/
│   └── index.html                           # Página Sobre Nós (/sobre/)
├── servicos/
│   └── index.html                           # Hub completo de serviços (/servicos/)
├── lavagem-de-roupas/
│   └── index.html                           # Serviço: Lavagem de roupas (/lavagem-de-roupas/)
├── lavanderia-empresarial/
│   └── index.html                           # Serviço B2B: Lavanderia empresarial (/lavanderia-empresarial/)
├── limpeza-de-tapetes/
│   └── index.html                           # Serviço: Limpeza e higienização de tapetes (/limpeza-de-tapetes/)
├── limpeza-de-cortinas/
│   └── index.html                           # Serviço: Cortinas, reparos e persianas (/limpeza-de-cortinas/)
├── higienizacao-de-estofados/
│   └── index.html                           # Serviço: Higienização de sofás e estofados (/higienizacao-de-estofados/)
├── lavagem-de-calcados/
│   └── index.html                           # Serviço: Lavagem de tênis e calçados (/lavagem-de-calcados/)
├── lavagem-de-edredons/
│   └── index.html                           # Serviço: Lavagem de edredons e cobertores (/lavagem-de-edredons/)
├── planos/
│   └── index.html                           # Modalidades: Avulso, planos mensais e empresariais (/planos/)
├── contato/
│   └── index.html                           # Canais de contato, formulário WhatsApp e localização (/contato/)
├── politica-de-privacidade/
│   └── index.html                           # Política de Privacidade e LGPD (/politica-de-privacidade/)
├── bio/
│   └── index.html                           # Página Link na Bio para redes sociais (/bio/ — noindex, follow)
├── assets/
│   ├── logo-lavanderia.png                  # Logotipo original preservado intacto (fallback e Schema)
│   ├── css/
│   │   └── style.css                        # Folha de estilos principal e design system
│   ├── js/
│   │   └── main.js                          # Script Vanilla JS (menu, dropdown, FAQ, formulário WhatsApp, ano)
│   ├── images/
│   │   ├── logo-lavanderia-160.webp         # Logotipo WebP otimizado para cabeçalho/rodapé
│   │   ├── logo-lavanderia-512.webp         # Logotipo WebP de alta resolução
│   │   └── og-lavanderia-ville-de-france.png # Imagem Open Graph / Twitter Card (1200x630)
│   └── favicon/
│       ├── favicon.ico
│       ├── favicon-16x16.png
│       ├── favicon-32x32.png
│       ├── apple-touch-icon.png
│       ├── icon-192.png
│       ├── icon-512.png
│       └── site.webmanifest
└── documentation/                           # Artefatos internos de planejamento e histórico de prompts (fora do sitemap)
    ├── plano-implementacao.md
    └── promptHistory.md
```

---

## ▶️ 5. Como Executar Localmente

Como o site utiliza caminhos absolutos a partir da raiz (ex.: `/assets/css/style.css`, `/sobre/`, `/servicos/`), **execute sempre por meio de um servidor HTTP local** em vez de abrir os arquivos diretamente com `file://`.

### Opção 1 — Python 3 (recomendado, sem instalar pacotes)
```bash
python3 -m http.server 8765
```
Acesse no navegador: `http://localhost:8765/`

### Opção 2 — Node.js (`npx serve`)
```bash
npx serve . -l 8765
```
Acesse no navegador: `http://localhost:8765/`

### Opção 3 — VS Code (extensão Live Server)
1. Abra a pasta raiz do repositório no VS Code.
2. Clique em **Go Live** na barra inferior direita (ou clique com o botão direito em `index.html` → *Open with Live Server*).

### Validação Rápida de Sintaxe JS (opcional)
```bash
node --check assets/js/main.js
```

---

## ✏️ 6. Como Editar Conteúdos

Todas as páginas são arquivos HTML independentes e comentados em português para facilitar manutenção sem curva de aprendizado.

### Boas Práticas ao Editar Textos e Blocos
1. **Hierarquia de títulos:** mantenha **exatamente um `<h1>` por página**, seguido de `<h2>` para seções e `<h3>` para cards/subblocos.
2. **SEO sincronizado:** se alterar `<title>` ou `<meta name="description">` de uma página, atualize também:
   - as meta tags `og:title`, `og:description`, `twitter:title` e `twitter:description` no `<head>`;
   - a propriedade `"name"` / `"description"` do bloco JSON-LD na mesma página;
   - a matriz da Seção 2 do arquivo [`SEO.md`](./SEO.md).
3. **FAQs (Perguntas Frequentes):** cada item segue o padrão acessível:
   ```html
   <div class="faq-item">
     <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="faq-exemplo-1">
       <span>Texto da pergunta</span>
       <span class="faq-icon" aria-hidden="true">+</span>
     </button>
     <div class="faq-panel" id="faq-exemplo-1">
       <p>Texto claro e objetivo da resposta.</p>
     </div>
   </div>
   ```
   Certifique-se de que o atributo `aria-controls` do botão corresponda exatamente ao `id` único do `.faq-panel`.
4. **Conformidade comercial obrigatória:** não insira tabelas de preço, horários fictícios, e-mails não confirmados, serviços não executados pela empresa ou promessas absolutas de remoção total de manchas/odores/micro-organismos.
5. **Rodapé obrigatório:** preserve sempre a última linha institucional do rodapé (`SITE DESENVOLVIDO POR` + link azul para `https://siteprofissional.pro` com a classe `.footer-credit-link`) em todas as 15 páginas.

---

## 🏢 7. Como Alterar Dados da Empresa

Os dados oficiais atuais cadastrados no projeto são:

| Dado | Valor Atual |
| :--- | :--- |
| **Nome** | `Lavanderia Ville de France` |
| **Responsável** | `Danilo` |
| **CNPJ** | `66.168.656/0001-26` |
| **Telefone / WhatsApp** | `(14) 99852-1062` / `+55 14 99852-1062` / `5514998521062` |
| **Endereço** | `Rua Theobaldo José da Costa, 70 – Residencial Ville de France, Ourinhos – SP, CEP 19903-354` |
| **Google Maps** | `https://maps.app.goo.gl/rZvmUznpHuCbYrPS6` |
| **Instagram** | `https://www.instagram.com/lavanderiavilledefrance/` |
| **Facebook** | `https://www.facebook.com/lavanderiavilledefrance/` |
| **Entidade JSON-LD (`@id`)** | `https://lavanderiaemourinhos.com.br/#empresa` |

### Onde Atualizar em Caso de Mudança
1. **Telefone / WhatsApp:**
   - Em `assets/js/main.js`, atualize a constante `var WHATSAPP_PHONE = '5514998521062';` (linha 19).
   - Em todos os 15 arquivos `.html`, substitua os links `https://wa.me/5514998521062`, os links `tel:+5514998521062`, o texto exibido `(14) 99852-1062` e o campo `"telephone"` no JSON-LD.
2. **Endereço, CNPJ, Nome ou Redes Sociais:**
   - Atualize no rodapé de todas as páginas, na página `/sobre/`, na página `/contato/`, na página `/politica-de-privacidade/`, na página `/bio/` e no bloco `<script type="application/ld+json">` de cada página (mantendo `@id: "https://lavanderiaemourinhos.com.br/#empresa"` e `"@type": "DryCleaningOrLaundry"`).
   - Reflita as alterações também em [`SEO.md`](./SEO.md) e no **Google Perfil da Empresa** para preservar a consistência de NAP (*Name, Address, Phone*).
3. **Domínio oficial (caso mude no futuro):**
   - Atualize `CNAME`, `robots.txt`, `sitemap.xml`, todas as tags `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image` e URLs dentro do JSON-LD.

---

## 🖼️ 8. Como Adicionar Imagens

> **Contexto importante da operação:** atualmente, a Lavanderia Ville de France opera a partir de residência e o site foi projetado para já estar **visualmente completo, limpo e confiável** sem recorrer a fotos genéricas de banco de imagem ou imagens artificiais de instalações fictícias.

Caso o cliente deseje incluir **fotografias reais próprias** no futuro (ex.: peças dobradas, antes/depois autorizados de cortinas, tapetes, estofados ou edredons):

1. **Preserve a logo original:** nunca apague `assets/logo-lavanderia.png` (ela é a fonte oficial da marca, fallback de `<picture>` e referência no JSON-LD).
2. **Salve os novos arquivos em `assets/images/`** com nomes semânticos em minúsculas e hifens (ex.: `limpeza-cortinas-ourinhos.webp`).
3. **Otimização obrigatória:**
   - Converta para **WebP** (qualidade 78–82%) visando arquivos abaixo de **120 KB** para cards e **200 KB** para destaques.
   - Redimensione para o tamanho real de exibição (ex.: `800×600` ou `1200×800`, evitando enviar fotos originais de câmera de 4000px).
4. **Boas práticas no HTML:**
   - Sempre informe `width` e `height` explícitos para evitar *Cumulative Layout Shift (CLS)*.
   - Utilize `loading="lazy"` e `decoding="async"` em todas as imagens abaixo da primeira dobra.
   - Escreva atributos `alt` descritivos, naturais e em português (ex.: `alt="Cortina de tecido higienizada pela Lavanderia Ville de France em Ourinhos"`).

```html
<picture>
  <source srcset="/assets/images/exemplo-servico.webp" type="image/webp" />
  <img
    src="/assets/images/exemplo-servico.jpg"
    alt="Descrição real e objetiva da imagem"
    width="800"
    height="600"
    loading="lazy"
    decoding="async"
  />
</picture>
```

---

## ➕ 9. Como Adicionar Novos Serviços

Para adicionar um novo serviço no futuro mantendo 100% da integridade de navegação, SEO e métricas:

1. **Crie a pasta e a página do serviço:**
   - Crie `/nome-do-servico/index.html` usando uma página existente (ex.: `limpeza-de-tapetes/index.html`) como modelo base.
   - Atualize `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, Twitter Card, JSON-LD (`Service`, `WebPage`, `BreadcrumbList`), `<h1>`, conteúdo exclusivo, FAQs próprias, mensagens de WhatsApp e atributos `data-service="nome-do-servico"` e `data-page="nome-do-servico"`.
2. **Adicione nos menus de navegação (em todas as páginas com cabeçalho):**
   - Dropdown desktop (`#menu-servicos-desktop`).
   - Submenu mobile (`[data-mobile-submenu]`).
3. **Adicione no rodapé (em todas as páginas com rodapé):**
   - Coluna **Serviços** do `<footer>`.
4. **Adicione nas páginas de catálogo e conversão:**
   - Hub `/servicos/index.html` (novo card de serviço).
   - Home `index.html` (seção de serviços e lista `hasOfferCatalog` no JSON-LD).
   - Select `#contato-servico` do formulário em `/contato/index.html`.
5. **Atualize os arquivos de indexação e documentação:**
   - Inclua a nova URL canônica `https://lavanderiaemourinhos.com.br/nome-do-servico/` em `sitemap.xml` com `<lastmod>` atualizado.
   - Registre palavras-chave, `<title>` e `<meta name="description">` exatos na tabela do [`SEO.md`](./SEO.md).

---

## 💬 10. Como Atualizar Links de WhatsApp e Mensagens Pré-Preenchidas

Todos os links diretos de WhatsApp do site seguem o padrão oficial:

```text
https://wa.me/5514998521062?text=MENSAGEM_CODIFICADA_COM_URL_ENCODE
```

### Como Gerar Novas Mensagens Seguras (`encodeURIComponent`)
Sempre codifique acentos, espaços e pontuação com `encodeURIComponent` para evitar quebra em navegadores Android, iOS e WhatsApp Web. Você pode gerar rapidamente no console do navegador (F12) ou via terminal:

```javascript
// No console do navegador (DevTools):
const msg = 'Olá! Acessei o site da Lavanderia Ville de France e gostaria de um orçamento para limpeza de tapetes.';
console.log('https://wa.me/5514998521062?text=' + encodeURIComponent(msg));
```

```bash
# Ou via Python 3 no terminal:
python3 -c "import urllib.parse; msg='Olá! Gostaria de um orçamento.'; print('https://wa.me/5514998521062?text=' + urllib.parse.quote(msg, safe=''))"
```

### Mensagem Dinâmica do Formulário (`/contato/`)
Na página `/contato/`, o texto é montado dinamicamente pela função `initWhatsAppQuoteForm()` em `assets/js/main.js` (linhas 306–317), já aplicando `encodeURIComponent(lines.join('\n'))` e abrindo com `window.open(whatsappUrl, '_blank', 'noopener,noreferrer')`.

> **Checklist após atualizar:** teste o link em celular Android, iPhone e computador garantindo que o WhatsApp abre diretamente na conversa do número `(14) 99852-1062` com os acentos exibidos corretamente.

---

## 📊 11. Atributos `data-*` de Métricas e Integrações Futuras

O HTML já está **100% instrumentado para mensuração de cliques e conversões** sem precisar alterar a marcação das páginas no futuro. Atualmente existem **228 elementos de CTA** rastreáveis distribuídos pelas 15 páginas.

### 11.1 Mapa dos Atributos `data-*` Implementados

| Atributo | Finalidade | Valores Reais Implementados no Site |
| :--- | :--- | :--- |
| **`data-cta`** | Identifica o tipo de ação/canal acionado pelo usuário | `whatsapp`, `telefone`, `phone`, `formulario-whatsapp`, `instagram`, `facebook`, `maps`, `internal-link`, `navegacao` |
| **`data-service`** | Identifica o serviço, modalidade ou tema relacionado ao CTA | `geral`, `home`, `sobre`, `contato`, `servicos`, `todos-servicos`, `catalogo-servicos`, `lavagem-de-roupas`, `lavanderia-empresarial`, `lavanderia-empresarial-avulso`, `lavanderia-empresarial-plano`, `limpeza-de-tapetes`, `limpeza-de-cortinas`, `limpeza-de-cortinas-residencial`, `limpeza-de-cortinas-empresarial`, `higienizacao-de-estofados`, `lavagem-de-calcados`, `lavagem-de-edredons`, `planos`, `plano-residencial`, `plano-empresarial`, `avulso`, `residencial`, `localizacao`, `area-atendimento`, `rota`, `institucional`, `privacidade`, `site-oficial`, `404` |
| **`data-page`** | Identifica a página onde ocorreu o clique | `home`, `sobre`, `servicos`, `lavagem-de-roupas`, `lavanderia-empresarial`, `limpeza-de-tapetes`, `limpeza-de-cortinas`, `higienizacao-de-estofados`, `lavagem-de-calcados`, `lavagem-de-edredons`, `planos`, `contato`, `politica-de-privacidade`, `bio`, `404` |
| **`data-position`** | Identifica a posição/bloco na página para análise de performance por seção | `header`, `hero`, `mobile-menu`, `mobile-drawer`, `flutuante`, `floating`, `footer`, `footer-contact`, `footer-social`, `cta-final`, `cta-band`, `card-servico`, `catalog-card`, `card-residencial`, `card-empresarial`, `card-maps`, `audience-card`, `banner-avulso`, `banner-planos`, `plans-banner`, `secao-sobre`, `secao-publicos`, `secao-area`, `localizacao`, `redes`, `sidebar`, `formulario`, `erro-box`, `botao-1` a `botao-8` (página `/bio/`) |

### 11.2 Exemplo de Listener Pronto para Eventos (`dataLayer` / `gtag`)

Quando o cliente ativar **GTM** ou **GA4**, basta adicionar o bloco abaixo em `assets/js/main.js` para disparar eventos estruturados automaticamente a cada clique em qualquer CTA:

```javascript
document.addEventListener('click', function (event) {
  var cta = event.target.closest('[data-cta]');
  if (!cta) return;

  var payload = {
    event: 'cta_click',
    cta_type: cta.getAttribute('data-cta') || '',
    cta_service: cta.getAttribute('data-service') || 'geral',
    cta_page: cta.getAttribute('data-page') || '',
    cta_position: cta.getAttribute('data-position') || ''
  };

  // Compatível com Google Tag Manager (dataLayer)
  if (window.dataLayer && Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  // Compatível com Google Analytics 4 direto (gtag.js)
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'cta_click', payload);
  }
});
```

### 11.3 Passo a Passo para Integrações Futuras (Sem IDs Fictícios)

> ⚠️ **Importante:** nenhum script de rastreamento ou ID fictício está instalado atualmente no site. Substitua os placeholders abaixo (`G-XXXXXXXXXX`, `GTM-XXXXXXX`, `SEU_PIXEL_ID`, `AW-XXXXXXXXXX`) **somente** pelos identificadores reais fornecidos pelo cliente e atualize a `/politica-de-privacidade/` ao ativar cookies analíticos ou de mídia paga.

1. **Google Search Console (GSC):**
   - Crie a propriedade de domínio `lavanderiaemourinhos.com.br` no [Search Console](https://search.google.com/search-console/).
   - Valide via registro DNS `TXT` (recomendado) ou meta tag de verificação no `<head>` da `index.html`.
   - Envie o sitemap `sitemap.xml` e acompanhe o guia detalhado na Seção 7 do [`SEO.md`](./SEO.md).
2. **Google Tag Manager (GTM — recomendado para centralizar tags):**
   - Crie o contêiner Web no [Google Tag Manager](https://tagmanager.google.com/) e obtenha seu ID real (`GTM-XXXXXXX`).
   - Insira o snippet `<script>` do GTM no `<head>` e o `<noscript>` logo após a abertura de `<body>` nas páginas HTML.
   - Crie variáveis de Camada de Dados (`cta_type`, `cta_service`, `cta_page`, `cta_position`) e o acionador de Evento Personalizado `cta_click`.
3. **Google Analytics 4 (GA4):**
   - **Via GTM (recomendado):** adicione a tag *Tag do Google* com o ID de medição real (`G-XXXXXXXXXX`) disparando em *Initialization - All Pages*, e uma tag *GA4 Event* para `cta_click`.
   - **Via instalação direta:** insira o snippet `gtag.js` com o ID real `G-XXXXXXXXXX` no `<head>` e habilite o listener da Seção 11.2.
   - Marque os eventos onde `cta_type == "whatsapp"` ou `cta_type == "formulario-whatsapp"` como **Eventos-chave (Conversões)**.
4. **Meta Pixel (Facebook / Instagram Ads):**
   - Crie o conjunto de dados no Gerenciador de Eventos da Meta e obtenha o `SEU_PIXEL_ID`.
   - Instale via GTM (tag HTML personalizada ou template oficial Meta Pixel) com `PageView` em todas as páginas.
   - Dispare o evento padrão `Contact` (ou `Lead`) quando `cta_type` for `whatsapp` ou `formulario-whatsapp`, passando `content_name: cta_service`.
5. **Google Ads (Acompanhamento de Conversões):**
   - Crie uma ação de conversão do tipo *Contato / Clique para WhatsApp* no Google Ads para obter `AW-XXXXXXXXXX` e o rótulo de conversão (`CONVERSION_LABEL`).
   - Configure no GTM a tag *Acompanhamento de conversões do Google Ads* (e o *Vinculador de conversões*) acionada quando `cta_type` for `whatsapp`, `formulario-whatsapp` ou `telefone`.

---

## 🚀 12. Como Publicar no GitHub Pages

O projeto foi estruturado para publicação direta, sem etapa de build (sem GitHub Actions obrigatórias):

1. Envie os arquivos da raiz do projeto para a branch principal (`main`) do repositório no GitHub.
2. **Preserve intacto o arquivo `CNAME`** na raiz contendo exatamente:
   ```text
   lavanderiaemourinhos.com.br
   ```
3. No GitHub, acesse **Settings → Pages**:
   - Em **Source**, selecione **Deploy from a branch**.
   - Em **Branch**, selecione `main` e a pasta `/ (root)`, depois clique em **Save**.
4. Em **Custom domain**, confirme `lavanderiaemourinhos.com.br` (lido automaticamente do `CNAME`).
5. No provedor de DNS do domínio `lavanderiaemourinhos.com.br`, garanta o apontamento dos registros `A` do GitHub Pages (e `CNAME` para `www` apontando para o domínio apex/GitHub Pages, se utilizado).
6. Assim que o certificado TLS for emitido automaticamente pelo GitHub Pages, marque **Enforce HTTPS**.
7. Pós-publicação, valide:
   - `https://lavanderiaemourinhos.com.br/`
   - `https://lavanderiaemourinhos.com.br/robots.txt`
   - `https://lavanderiaemourinhos.com.br/sitemap.xml`
   - `https://lavanderiaemourinhos.com.br/bio/`
   - Uma URL inexistente (ex.: `/pagina-teste-404`) para confirmar o carregamento da `404.html`.

---

## 📋 13. Informações Pendentes de Confirmação pelo Cliente

Para manter transparência absoluta e evitar qualquer dado fictício no site publicado, os itens abaixo **foram intencionalmente omitidos** até confirmação expressa do responsável pela **Lavanderia Ville de France**:

- [ ] **Horário oficial de atendimento:** dias da semana e faixas de horário (quando confirmado, adicionar em `/contato/`, no rodapé e em `openingHoursSpecification` no JSON-LD).
- [ ] **E-mail comercial oficial:** caso a empresa deseje disponibilizar um endereço de e-mail além do WhatsApp e telefone.
- [ ] **Modalidades logísticas de coleta e entrega:** se há coleta/entrega própria, bairros/regiões específicos atendidos ou regras de agendamento (atualmente o site orienta a consulta direta pelo WhatsApp).
- [ ] **Segmentos empresariais específicos:** se a empresa desejar destacar ramos específicos em `/lavanderia-empresarial/` no futuro.
- [ ] **Fotografias reais próprias:** fotos nítidas de peças higienizadas ou serviços autorizados para enriquecer as páginas (opcional).
- [ ] **IDs reais de rastreamento e analytics:** Google Analytics 4 (`G-...`), Google Tag Manager (`GTM-...`), verificação do Google Search Console, Meta Pixel e Google Ads (caso optem por campanhas e métricas).

---

## 🇺🇸 English Summary — Technical Overview

### Overview
Static institutional website for **Lavanderia Ville de France**, a residential and commercial (B2B) laundry service located in **Ourinhos – SP, Brazil** (`https://lavanderiaemourinhos.com.br/`). Built with zero frameworks and zero build steps for direct hosting on **GitHub Pages**, focused on local SEO, accessibility (WCAG), transparent business information, and direct **WhatsApp** lead conversion (no public pricing tables).

### Tech Stack & Architecture
- **Frontend:** Semantic HTML5 (15 pages: 13 indexable in `sitemap.xml` + `/bio/` and `/404.html` with `noindex, follow`), pure CSS3 design system (`assets/css/style.css`), and lightweight dependency-free Vanilla JS (`assets/js/main.js`).
- **Structured Data & Local SEO:** Valid JSON-LD (`@graph` with `DryCleaningOrLaundry`, `WebSite`, `WebPage`, `Service`, and `BreadcrumbList`), canonical URLs, Open Graph / Twitter metadata, `robots.txt`, `sitemap.xml`, and full SEO playbook in [`SEO.md`](./SEO.md).
- **Analytics-Ready Instrumentation:** 228 CTA elements pre-tagged with `data-cta`, `data-service`, `data-page`, and `data-position` attributes for future GA4, Google Tag Manager, Meta Pixel, and Google Ads integration without touching HTML.
- **Built with Google Antigravity:** Orchestrated using AI agents (`orchestrator`, `project-planner`, `frontend-specialist`, `seo-specialist`, `test-engineer`, `browser`) and specialized skill packs (`frontend-design`, `seo-fundamentals`, `clean-code`, `plan-writing`, `brainstorming`, `vulnerability-scanner`, `webapp-testing`).

### Local Development & Deployment
```bash
# Run locally (required due to root-relative paths)
python3 -m http.server 8765
# Open http://localhost:8765/
```
- **Deploy:** Push to `main` with `CNAME` (`lavanderiaemourinhos.com.br`) preserved at root, enable **GitHub Pages** (`main` / `/ (root)`), and turn on **Enforce HTTPS**.
- **Pending Client Confirmations:** Official business hours, commercial email (if any), pickup/delivery logistics, specific B2B verticals, real service photos (optional), and real GA4/GTM/GSC/Meta Pixel/Google Ads tracking IDs.
