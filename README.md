# Vinicius Soares: Bio Link

Página pessoal de link-in-bio, construída com React e Tailwind CSS. Reúne, em um único lugar, a apresentação profissional, o link principal (Núcleo de Dados) e os canais de contato (WhatsApp, e-mail e redes sociais).

## Visão geral

O projeto é uma landing page única (single page), leve e rápida, pensada para ser usada como link central em biografias de redes sociais (estilo Linktree). Todo o conteúdo: nome, cargo, textos, links e cores, é centralizado em um único arquivo de configuração, permitindo atualizações sem precisar tocar nos componentes visuais.

## Principais funcionalidades

- **Perfil**: foto, nome, cargo e descrição curta.
- **Card de destaque (CTA)**: link principal para o Núcleo de Dados.
- **Contato rápido**: cards para WhatsApp (com mensagem pré-preenchida) e e-mail.
- **Redes sociais**: LinkedIn, GitHub e Instagram.
- **Tema claro/escuro**: alternância manual, com preferência salva no navegador e detecção automática do tema do sistema no primeiro acesso.
- **Animações sutis**: microinterações de entrada e hover via Framer Motion.
- **Totalmente responsivo**: layout otimizado para mobile, tablet e desktop.

## Tecnologias utilizadas

| Tecnologia | Uso |
| --- | --- |
| [React 19](https://react.dev/) | Biblioteca de UI |
| [Vite](https://vite.dev/) | Build tool e servidor de desenvolvimento |
| [Tailwind CSS 4](https://tailwindcss.com/) | Estilização utilitária |
| [Framer Motion](https://www.framer.com/motion/) | Animações e microinterações |
| [lucide-react](https://lucide.dev/) | Ícones |
| [Oxlint](https://oxc.rs/) | Linter |

## Estrutura do projeto

```
bio/
├── public/
│   └── favicon.svg          # Ícone da aba do navegador
├── src/
│   ├── assets/               # Imagens estáticas importadas pelos componentes
│   │   └── foto-perfil.png
│   ├── components/
│   │   ├── ui/                # Componentes de interface reutilizáveis, sem regra de negócio
│   │   │   ├── icons/
│   │   │   │   └── BrandIcons.jsx   # Ícones de marca (SVG puro)
│   │   │   └── LinkButton.jsx       # Card de link genérico (base de todos os cards)
│   │   ├── ActionButton.jsx   # Card do CTA principal (Núcleo de Dados)
│   │   ├── Contact.jsx        # Cards de contato (WhatsApp e e-mail)
│   │   ├── Footer.jsx         # Rodapé com copyright
│   │   ├── Header.jsx         # Cabeçalho fixo com alternância de tema
│   │   ├── Hero.jsx           # Bloco de identidade (foto, nome, cargo, descrição)
│   │   ├── Profile.jsx        # Foto de perfil circular
│   │   └── SocialLinks.jsx    # Ícones de redes sociais
│   ├── config/
│   │   └── site.js            # Fonte única de conteúdo: textos, links e cores
│   ├── hooks/
│   │   └── useTheme.js        # Hook de tema claro/escuro (localStorage + prefers-color-scheme)
│   ├── App.jsx                 # Composição da página
│   ├── index.css               # Estilos globais e tokens do Tailwind
│   └── main.jsx                 # Ponto de entrada da aplicação
├── index.html
├── vite.config.js
├── postcss.config.js
├── .oxlintrc.json
└── package.json
```

### Por que essa organização

- **`config/site.js` como fonte única de verdade**: todo texto, link e cor exibidos na página vivem aqui. Isso evita duplicação de conteúdo espalhado pelos componentes e permite atualizar o site sem mexer em JSX.
- **`components/ui/`**: componentes genéricos e reutilizáveis (o card de link e os ícones de marca), sem qualquer regra de negócio — podem ser usados em qualquer contexto.
- **`components/` (raiz)**: componentes de seção, específicos desta página (Hero, Header, Contact, etc.), que consomem os dados de `config/site.js` e montam a UI usando os componentes de `ui/`.

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (já incluso no Node.js)

## Instalação

```bash
git clone <url-do-repositorio>
cd bio
npm install
```

## Configuração do ambiente

Não há variáveis de ambiente obrigatórias, o projeto não depende de API externa. Todo o conteúdo é editado diretamente em [`src/config/site.js`](src/config/site.js):

- `profile`: nome, cargo, descrição e foto.
- `mainAction`: título, descrição, link e cor do card de destaque.
- `contact`: número do WhatsApp, mensagem padrão, e-mail e cores dos cards.
- `socialLinks`: lista de redes sociais exibidas no rodapé.

Para trocar a foto de perfil, substitua o arquivo em `src/assets/foto-perfil.png` (ou aponte o import em `site.js` para outro arquivo).

## Como executar em desenvolvimento

```bash
npm run dev
```

A aplicação sobe em `http://localhost:5173` (ou próxima porta livre) com hot-reload habilitado.

## Como gerar a versão de produção

```bash
npm run build
```

Os arquivos otimizados são gerados em `dist/`. Para conferir o resultado localmente antes do deploy:

```bash
npm run preview
```

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com hot-reload |
| `npm run build` | Gera a build de produção em `dist/` |
| `npm run preview` | Serve localmente a build de produção gerada |
| `npm run lint` | Executa o Oxlint sobre o código-fonte |

## Padrões de organização adotados

- **Separação conteúdo × apresentação**: dados em `config/`, visual em `components/`.
- **Componentes de UI vs. componentes de seção**: primitivos reutilizáveis ficam em `components/ui/`; composições específicas da página ficam na raiz de `components/`.
- **Sem comentários redundantes**: comentários existem apenas onde a intenção não é óbvia pelo nome/código (ex.: formato esperado do número de WhatsApp).
- **Estilização utilitária consistente**: uso exclusivo de classes Tailwind, sem CSS-in-JS ou módulos CSS paralelos, evitando duas formas de estilizar o mesmo projeto.
- **Tema claro/escuro via classe `dark` no `<html>`**, seguindo a convenção do Tailwind (`darkMode: 'class'`), com persistência em `localStorage`.

## Guia de contribuição

Projeto pessoal de uso individual, não há processo formal de contribuição externa no momento. Caso deseje propor uma alteração:

1. Crie um branch a partir de `main`.
2. Rode `npm run lint` e `npm run build` antes de enviar a alteração, garantindo que nada quebrou.
3. Descreva claramente o que mudou e por quê.

## Licença

Ainda não definida. Todos os direitos reservados a Vinicius Soares até que uma licença seja explicitamente adotada.
