# Ahav Creative Studio — Design System

> Arquivo lido automaticamente pelo Claude Code.  
> Toda página, componente ou estilo criado neste projeto DEVE seguir estas
> regras. Não inventar tokens, não usar hex avulso, não trocar fontes.

---

## Identidade

**Ahav Creative Studio** — estúdio de design especializado em identidade visual
e branding, com atuação em web design, motion, 3D e integração de AI tools.

**Tom visual:** sofisticado e orgânico. Paleta terrosa quente com tensão roxa —
não é minimalista branco, não é tech azul. É autoral, quente, com profundidade.  
**Densidade:** equilibrada. Respiro generoso, mas não vazio.  
**Motion:** fluido e intencional. Microinterações suaves, entradas em cascata.

---

## Logos

Dois arquivos SVG na raiz do projeto:

| Arquivo | Uso |
|---|---|
| `Asset_54.svg` | Logo branca — sobre fundos escuros (uso padrão) |
| `Asset_55.svg` | Logo preta — sobre fundos claros |

**Nunca** recolorir os paths da logo. **Nunca** distorcer proporções.  
Tamanho mínimo: 120px de largura. Área de proteção: 1× a altura do símbolo em
todos os lados.

---

## Paleta de Cores

Use **sempre** as variáveis CSS. Nunca hex avulso no código.

### Cores primárias — identidade quente

```css
--orange:       #E98923;   /* laranja — energia, destaque */
--orange-deep:  #DA5A01;   /* laranja escuro — CTA, peso */
--burnt:        #9C3E00;   /* vinho/terracota — âncora quente */
```

### Cores secundárias — tensão roxa

```css
--purple-light: #CD9BE4;   /* lavanda — acento suave, badges, glows */
--purple:       #7D3AA1;   /* roxo — CTA secundário, destaques */
--purple-deep:  #4A1567;   /* roxo profundo — fundos ricos, overlays */
```

### Cores de suporte — natureza

```css
--green-lime:   #92AD22;   /* verde lima — validação, inovação */
--green-moss:   #6D800D;   /* verde musgo — suporte, estabilidade */
--green-deep:   #3B4508;   /* verde escuro — fundos alternativos */
```

### Neutros — base e respiro

```css
--cream:        #ECDCBB;   /* bege claro — fundo claro, texto sobre escuro */
--sand:         #D4C5A6;   /* bege rosado — superfícies neutras */
--ink:          #1A1008;   /* quase-preto quente — fundo base escuro */
--ink-mid:      #2C1F0E;   /* fundo intermediário */
--ink-surface:  #3D2C18;   /* superfície de componentes escuros */
```

### Texto

```css
--text-primary:  #ECDCBB;                  /* texto principal (fundo escuro) */
--text-muted:    rgba(236,220,187,0.65);   /* secundário, metadata */
--text-dark:     #1A1008;                  /* texto sobre fundo claro */
--text-dark-muted: rgba(26,16,8,0.60);    /* secundário sobre fundo claro */
```

### Bordas

```css
--border-subtle:  rgba(236,220,187,0.08);
--border-default: rgba(236,220,187,0.16);
--border-strong:  rgba(236,220,187,0.30);
```

### Regras de cor obrigatórias

- Fundo padrão do `<body>`: `--ink` (quase-preto quente, **nunca `#000000` frio**)
- Texto padrão: `--text-primary` (`#ECDCBB`). **Nunca `#fff` ou `#ffffff`.**
- CTA primário: `--orange-deep` (`#DA5A01`) com texto `--ink`
- CTA secundário: borda `--purple`, texto `--purple-light`
- Badges/pills: fundo `rgba(205,155,228,0.12)`, texto `--purple-light`
- Não introduzir cinzas neutros (`#888`, `#ccc`) — usar `--text-muted` ou `--sand`
- Não usar azuis, não usar preto puro `#000000` como fundo

---

## Tipografia

```css
--font-display: 'Galine', serif;          /* títulos e destaques */
--font-body:    'Gilroy', 'Poppins', sans-serif;  /* textos corridos */
```

### Carregamento

**Galine** — fonte custom. Deve estar em `/fonts/Galine.woff2` (ou equivalente).

```css
@font-face {
  font-family: 'Galine';
  src: url('/fonts/Galine.woff2') format('woff2');
  font-weight: 400 900;
  font-display: swap;
}
```

**Gilroy** — fonte custom. Se não disponível, usar **Poppins** via Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

```css
/* Fallback automático via variável — nunca trocar para Inter ou Roboto */
--font-body: 'Gilroy', 'Poppins', sans-serif;
```

### Escala tipográfica

| Papel | Tamanho | Peso | Fonte | Uso |
|---|---|---|---|---|
| Display hero | clamp(52px,9vw,104px) | 700–900 | Galine | Headline principal |
| H1 | clamp(36px,5vw,68px) | 700 | Galine | Títulos de página |
| H2 | clamp(24px,3.5vw,44px) | 600 | Galine | Subtítulos de seção |
| H3 | clamp(18px,2vw,28px) | 600 | Galine ou Gilroy/Poppins | Títulos de card |
| Body large | 18–20px | 400 | Gilroy/Poppins | Parágrafos de destaque |
| Body | 15–16px | 400 | Gilroy/Poppins | Texto corrido |
| Small / label | 12–13px | 500–600 | Gilroy/Poppins | Metadata, captions |
| Nav / utility | 11–12px | 500 | Gilroy/Poppins | Navegação, microcopy |

### Regras tipográficas

- Galine: apenas em títulos, quotes grandes e logotipos textuais
- Gilroy/Poppins: todo o resto
- Nav e labels utilitários: `text-transform: uppercase`, `letter-spacing: 0.08em`
- Largura de coluna de texto: `max-width: 65ch`
- Line-height: 1.0–1.1 para display/H1, 1.7 para body
- **Nunca** usar `font-weight: 300` no corpo — mínimo 400

---

## Espaçamento e Layout

```css
--space-1:  4px;
--space-2:  8px;
--space-3:  12px;
--space-4:  16px;
--space-5:  24px;
--space-6:  32px;
--space-7:  48px;
--space-8:  64px;
--space-9:  96px;
--space-10: 128px;

--container-max: 1280px;
--container-pad: clamp(20px, 6vw, 96px);

--radius-sm:   6px;
--radius-md:   12px;
--radius-lg:   20px;
--radius-xl:   32px;
--radius-full: 9999px;
```

### Regras de layout

- Body → `--ink` como fundo base
- Largura máxima `--container-max`, padding `--container-pad`
- Seções alternadas podem usar `--ink-mid` ou `--purple-deep` como fundo
- Hero e blocos editoriais: assimetria permitida e encorajada
- Seções informativas: grid estável (2–3 colunas)
- Mobile < 768px: coluna única, sem overflow horizontal
- Espaço vertical entre seções: `clamp(72px, 12vw, 140px)`

---

## Motion & Easing

```css
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-spring:   cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-in-out:   cubic-bezier(0.4, 0, 0.2, 1);

--duration-fast:   150ms;
--duration-base:   300ms;
--duration-slow:   600ms;
--duration-x-slow: 1000ms;
```

### Regras de motion

- Animar apenas `transform` e `opacity` — nunca `width`, `height`, `top`, `left`
- Entradas em cascata: `animation-delay` de 80ms por elemento
- Hover: `translateY(-2px)` + leve mudança de opacidade
- Sem loops infinitos visíveis (exceto elementos decorativos de fundo)
- Respeitar `prefers-reduced-motion: reduce`

---

## Componentes

### Botão primário

```css
.btn-primary {
  background: var(--orange-deep);
  color: var(--ink);
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 14px 30px;
  border-radius: var(--radius-full);
  border: none;
  cursor: pointer;
  transition: opacity 150ms var(--ease-out-expo),
              transform 150ms var(--ease-spring);
}
.btn-primary:hover {
  opacity: 0.85;
  transform: translateY(-1px);
}
.btn-primary:active { transform: scaleY(0.96); }
```

### Botão secundário

```css
.btn-secondary {
  background: transparent;
  color: var(--purple-light);
  border: 1px solid var(--purple);
  /* mesma tipografia e padding do primário */
}
.btn-secondary:hover {
  background: rgba(74,21,103,0.20);
  border-color: var(--purple-light);
}
```

### Card base (fundo escuro)

```css
.card {
  background: var(--ink-surface);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  transition: border-color 300ms var(--ease-out-expo);
}
.card:hover { border-color: var(--border-strong); }
```

### Badge padrão

```css
.badge {
  background: rgba(205,155,228,0.12);
  color: var(--purple-light);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  padding: 4px 12px;
  border-radius: var(--radius-full);
}
.badge-orange {
  background: rgba(218,90,1,0.15);
  color: var(--orange);
}
.badge-green {
  background: rgba(146,173,34,0.15);
  color: var(--green-lime);
}
```

### Input

```css
.input {
  width: 100%;
  background: var(--ink-surface);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 15px;
  padding: 13px 16px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-default);
  outline: none;
  transition: border-color 150ms var(--ease-out-expo);
}
.input::placeholder { color: var(--text-muted); }
.input:focus { border-color: var(--orange); }
```

---

## Padrões de Fundo Decorativo

**Permitido:**
- Grain/noise sutil `opacity < 0.04` para adicionar textura orgânica
- Gradiente radial de `--purple-deep` ou `--burnt` a `opacity 0.12–0.18`
- Grid de pontos com `--text-muted` a `opacity 0.05`
- Formas orgânicas/blobs desfocadas como camada de profundidade

**Proibido:**
- Fundos completamente brancos (a marca não é clean-white)
- Gradientes azuis ou tech genéricos
- Fundo preto frio `#000` (usar `--ink` quente)
- Sombras coloridas agressivas em cards e botões

---

## Anti-Patterns — Nunca Fazer

| ❌ Errado | ✅ Correto |
|---|---|
| `background: #000` | `background: var(--ink)` |
| `color: #fff` | `color: var(--text-primary)` |
| `font-family: Inter` | `font-family: var(--font-body)` |
| Título em Gilroy/Poppins | Título em Galine |
| CTA azul ou verde | CTA em `--orange-deep` ou `--purple` |
| `#888`, `#ccc` como texto | `var(--text-muted)` |
| Box-shadow colorido pesado | Sem glow externo; usar borda sutil |
| Animar `width`/`height` | Animar `transform`/`opacity` |

---

## Checklist — Antes de Commitar

- [ ] Fundo do body é `--ink` (não preto frio, não branco)
- [ ] Todo texto usa `--text-primary` ou `--text-muted`
- [ ] Títulos em **Galine**, corpo em **Gilroy/Poppins**
- [ ] CTAs primários em `--orange-deep`
- [ ] Nenhum hex avulso — tudo via variável CSS
- [ ] Mobile < 768px sem overflow horizontal
- [ ] Animações em `transform`/`opacity` apenas
- [ ] `prefers-reduced-motion` respeitado

---

## Arquivo de Tokens

```html
<!-- Importar primeiro, antes de qualquer outro CSS -->
<link rel="stylesheet" href="/tokens.css">
```

```css
@import './tokens.css';
```
