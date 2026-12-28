# ✂️ Estilo Livre | Barbearia & Club

<p align="center">
  <img src="https://img.shields.io/badge/STATUS-DEMO%20ONLINE-C69749?style=for-the-badge" alt="Demo online"/>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/JSON-0C0C0E?style=for-the-badge&logo=json&logoColor=C69749" alt="JSON"/>
</p>

<h3 align="center">Sua identidade, sem regras.</h3>

<p align="center">
  Landing Page moderna e responsiva desenvolvida para a barbearia fictícia <strong>Estilo Livre</strong>, combinando estética urbana minimalista, paleta estrita de 3 cores, texturas sutis de couro e mármore, carregamento dinâmico via JSON e fluxo interativo de agendamento.
</p>

<p align="center">
  <a href="https://barbearia-estilo-livre-ten.vercel.app/">
    <strong>Acessar demonstração ↗️</strong>
  </a>
</p>

---

## 📖 Sobre o projeto

A **Estilo Livre | Barbearia & Club** é uma Landing Page criada com o objetivo de construir uma presença digital marcante, sofisticada e funcional para o segmento de barbearias contemporâneas.

A identidade visual abandona degradês em favor de blocos sólidos de alto contraste baseados em apenas **três cores** — **Preto Carvão**, **Off-White/Creme** e **Dourado Fosco** — enriquecidos por texturas sutis de **couro escuro** e **mármore claro** em seções estratégicas.

Além da apresentação institucional, o site oferece navegação direta para agendamento com pré-seleção de serviço e barbeiro, carrossel dinâmico de profissionais alimentado por arquivo JSON e cartão fidelidade digital.

## ✨ Funcionalidades

- [x] **Faixa Superior & Navbar Fixa:** Banner discreto de disponibilidade semanal no topo acompanhado de logotipo vetorial exclusivo (caveira de óculos) e navegação responsiva.
- [x] **Hero Section de Alto Impacto:** Apresentação da marca, prova social com avaliações, destaque do combo mais pedido e chamadas diretas para reserva.
- [x] **Menu de Serviços & Valores:** Cards organizados sobre textura de mármore claro com preços, duração estimada e atalho de agendamento pré-selecionado.
- [x] **Carrossel Dinâmico de Barbeiros:** Renderização assíncrona a partir de `/data/barbeiros.json` com navegação por botões, rolagem horizontal fluida e botão para agendar diretamente com o profissional escolhido.
- [x] **Diferenciais & Portfólio Real:** Seção de experiência (toalha quente, visagismo, ambiente climatizado e pontualidade) e galeria visual de cortes e estilos.
- [x] **Cartão Fidelidade Digital:** Simulação visual do programa de pontos (*Clube Estilo Livre*).
- [x] **Localização & Cópia Rápida:** Informações de endereço, horários de funcionamento e botão com feedback visual para copiar o endereço para a área de transferência.
- [x] **Modal Interativo de Agendamento:** Formulário dinâmico que preenche automaticamente o serviço e o barbeiro selecionados, exibindo resumo de confirmação imediata.

## 🧭 Seções do site

O website está estruturado na seguinte ordem de dobras:

| Seção | Descrição |
|:---|:---|
| **Home (Hero)** | Proposta de valor, identidade visual com logo exclusivo, prova social e botão de reserva. |
| **Serviços & Valores** | Tabela de preços em cards sobre fundo texturizado de mármore com agendamento direto. |
| **Barbeiros (Carrossel)** | Apresentação dinâmica dos profissionais carregada via `/data/barbeiros.json`. |
| **Diferenciais** | Os 4 pilares da experiência Estilo Livre (toalha quente, visagismo, conforto e pontualidade). |
| **Cortes & Estilo** | Portfólio fotográfico com referências de fade, barboterapia e cortes clássicos. |
| **Clube Fidelidade** | Cartão digital interativo de selos (*10 cortes + 1 grátis*). |
| **Onde Estamos** | Endereço completo, horários, botão para copiar localização e foto do ambiente. |

## 🎨 Identidade visual

A identidade visual utiliza uma paleta rigorosa de **3 cores** sem gradientes, equilibrando sobriedade e sofisticação com tipografia condensada para títulos (**Oswald**) e leitura limpa para textos (**Inter**).

**Paleta de cores**

| Papel na Interface | Cor | Código hexadecimal |
|:---|:---:|:---|
| **Preto Carvão** (Fundo principal & textura de couro) | ⬛ | `#0C0C0E` |
| **Off-White / Creme** (Fundo claro, textos & textura de mármore) | ⬜ | `#F4F3EF` |
| **Dourado Fosco** (Destaques, botões CTA & detalhes) | 🟨 | `#C69749` |

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|:---|:---|
| **HTML5** | Estruturação semântica do conteúdo e componentes da página. |
| **Tailwind CSS** | Estilização utilitária, grid responsivo e sistema de design. |
| **CSS3** | Texturas SVG customizadas (couro e mármore) e controle de rolagem do carrossel. |
| **JavaScript (ES6+)** | Consumo assíncrono via `fetch()`, renderização dinâmica, controle do carrossel, modal de agendamento e cópia de endereço. |
| **JSON** | Armazenamento desacoplado dos dados, fotos e especialidades dos barbeiros. |
| **Lucide Icons** | Biblioteca de ícones minimalistas utilizada em toda a interface. |
| **Google Fonts** | Tipografias **Oswald** (títulos) e **Inter** (corpo de texto). |

## 📁 Estrutura do projeto

```text
estilo-livre/
│
├── index.html              # Estrutura principal da landing page e modal
├── style.css               # Texturas de couro/mármore e estilos do carrossel
├── script.js               # Lógica de carregamento JSON, carrossel e agendamento
│
├── data/
│   └── barbeiros.json      # Base de dados dos barbeiros (nome, foto, especialidade)
│
└── README.md               # Documentação do projeto
```

## 🚀 Executando o projeto localmente

Como o projeto utiliza `fetch()` para carregar dinamicamente o arquivo `data/barbeiros.json`, é necessário executá-lo através de um servidor local (para evitar bloqueios de política CORS do navegador ao abrir o arquivo diretamente).

**1. Clone o repositório**

```bash
git clone URL_DO_SEU_REPOSITORIO
```

**2. Acesse a pasta do projeto**

```bash
cd estilo-livre
```

**3. Execute com um servidor local**

Abra a pasta no **Visual Studio Code** e clique em **"Go Live"** utilizando a extensão **Live Server** (ou utilize `npx serve .` no terminal).

## 🌐 Deploy

O projeto está publicado na Vercel.

<p align="center">
  <a href="https://barbearia-estilo-livre-ten.vercel.app/">
    <img src="https://img.shields.io/badge/VER%20PROJETO-C69749?style=for-the-badge&logo=vercel&logoColor=0C0C0E" alt="Acessar projeto"/>
  </a>
</p>

## 💡 Melhorias futuras

- Integração do formulário de agendamento diretamente com a API do WhatsApp para envio automático da reserva.
- Consulta real de disponibilidade de horários por barbeiro e data.
- Painel administrativo simples para gerenciamento de serviços e profissionais.

## 👩‍💻 Autoria

Projeto desenvolvido por **Sara Alves**, como parte da construção de portfólio na área de desenvolvimento Front-end.

O desenvolvimento teve como foco a arquitetura limpa com separação de responsabilidades (HTML, CSS, JS e JSON), design responsivo orientado à conversão e identidade visual autoral.

---

<p align="center">
  <strong>ESTILO LIVRE | BARBEARIA & CLUB</strong>
  <br/>
  <em>Sua identidade, sem regras.</em>
  <br/><br/>
  Desenvolvido por Sara Alves ✦
</p>
