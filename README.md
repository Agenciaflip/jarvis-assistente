# 🤖 JARVIS - Assistente Pessoal Inteligente

Assistente pessoal completo inspirado no Jarvis do Homem de Ferro, com interface futurista, voz real e módulos completos de produtividade.

## ✨ Funcionalidades

### 🔐 Autenticação
- Login futurista com animações
- Sistema de autenticação persistente
- Interface glassmorphism premium

### 🎯 Dashboard Principal
- Círculo central animado tipo Jarvis
- Partículas flutuantes em 3D
- Boas-vindas por voz ao fazer login
- Interface minimalista e tecnológica

### 🗣️ Sistema de Voz (TTS)
- **Voz real** usando Web Speech API
- Fala em português brasileiro
- Display visual do que está sendo falado
- Animação de ondas sonoras em tempo real

### 📋 Módulos

#### ✅ Tarefas (To-Do List)
- Criar tarefas com prioridade (baixa/média/alta)
- Data de vencimento
- Marcar como completa
- Deletar tarefas

#### 📅 Agenda (Calendário)
- Adicionar eventos com data/hora
- Descrição opcional
- Ordenação cronológica
- Visualização clara de compromissos

#### 💰 Financeiro
- Registrar receitas e despesas
- Categorização
- Cálculo automático de saldo
- Visualização de totais com gráficos

## 🎨 Design

**Paleta de cores Jarvis:**
- Azul: `#0066FF`
- Roxo: `#B026FF`
- Cyan: `#00D4FF`
- Background: `#0a0a0a` (preto)

**Estilo:**
- Minimalista premium
- Glassmorphism
- Animações suaves (Framer Motion)
- Efeitos de glow neon
- Partículas 3D (React Three Fiber)

## 🚀 Como Rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Acessar
http://localhost:3000
```

## 🔑 Login (Desenvolvimento)

Por enquanto aceita qualquer email/senha para fins de demonstração.

**Exemplo:**
- Email: `felipe@email.com`
- Senha: qualquer coisa

## 🛠️ Stack Tecnológica

- **Framework:** Next.js 16 + React 19
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS 4
- **Animações:** Framer Motion
- **3D:** React Three Fiber + Three.js
- **State:** Zustand (com persistência)
- **Datas:** date-fns
- **Voz:** Web Speech API (nativo do navegador)
- **Ícones:** Lucide React

## 📁 Estrutura do Projeto

```
jarvis-frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Layout principal
│   │   ├── page.tsx         # Página home (login/dashboard)
│   │   └── globals.css      # Estilos globais
│   ├── components/
│   │   ├── Auth/
│   │   │   └── LoginPage.tsx          # Tela de login
│   │   ├── Dashboard/
│   │   │   ├── MainDashboard.tsx      # Dashboard principal
│   │   │   ├── JarvisOrb.tsx          # Círculo central animado
│   │   │   └── VoiceDisplay.tsx       # Display de voz
│   │   ├── Jarvis/
│   │   │   └── ParticlesBackground.tsx # Partículas de fundo
│   │   └── Modules/
│   │       ├── Tasks.tsx              # Módulo de tarefas
│   │       ├── Calendar.tsx           # Módulo de agenda
│   │       └── Finance.tsx            # Módulo financeiro
│   ├── store/
│   │   ├── useAuth.ts       # Store de autenticação
│   │   └── useJarvis.ts     # Store do Jarvis (voz, dados)
│   └── lib/                 # Utilitários
├── public/                  # Arquivos estáticos
└── package.json
```

## 🎯 Próximas Features

- [ ] Integração com backend real (API)
- [ ] Reconhecimento de voz (Speech Recognition)
- [ ] Comandos por voz ("Jarvis, adicione uma tarefa")
- [ ] Dashboard com métricas e gráficos
- [ ] Integração com calendários (Google Calendar)
- [ ] Notificações push
- [ ] Modo escuro/claro
- [ ] Temas customizáveis
- [ ] Export de dados (PDF, Excel)
- [ ] Backup automático na nuvem
- [ ] App mobile (React Native)

## 💡 Dica de Uso

**Para ativar a voz no navegador:**
1. Chrome/Edge: funciona nativamente
2. Certifique-se de ter áudio habilitado
3. Primeira vez pode pedir permissão

## 📝 Licença

Desenvolvido por **Agência Café Online**

---

**Powered by Agência Café Online** 🚀
Criado com ❤️ para venda como plataforma SaaS
