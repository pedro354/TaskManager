# React Kanban

Um gerenciador de tarefas desenvolvido com **React e TypeScript**, inspirado na metodologia Kanban.

O projeto permite organizar atividades em um quadro visual com três etapas: **Para fazer, Em progresso e Concluído**. Com uma interface responsiva e recursos de Drag & Drop, é possível acompanhar o andamento das tarefas e gerenciar prioridades de maneira simples e intuitiva.

🔗 **[Acessar aplicação](https://task-manager21.vercel.app/)**

---

## Funcionalidades

- **Gerenciamento de tarefas:** criação, edição e exclusão de atividades.
- **Quadro Kanban:** organização das tarefas em três colunas conforme o status.
- **Drag & Drop:** movimentação de tarefas entre as colunas arrastando os cards.
- **Prioridades:** classificação das tarefas em baixa, média e alta.
- **Atualização de status:** alteração do progresso diretamente pelo card.
- **Validação de formulários:** validação dos dados utilizando Zod.
- **Indicadores:** visualização de estatísticas sobre as tarefas.
- **Layout responsivo:** interface adaptada para diferentes tamanhos de tela.
- **Persistência de dados:** integração com API REST e alternativa de armazenamento local.

---

## Tecnologias

### Frontend

| Tecnologia | Aplicação |
|---|---|
| React 19 | Construção da interface |
| TypeScript | Tipagem estática |
| Vite | Ambiente de desenvolvimento e build |
| Radix Themes | Componentes e elementos visuais |
| Radix Icons | Biblioteca de ícones |
| CSS | Estilização e responsividade |

### Gerenciamento e funcionalidades

| Tecnologia | Aplicação |
|---|---|
| Context API | Compartilhamento do estado das tarefas |
| Custom Hooks | Encapsulamento e reutilização de lógica |
| dnd-kit | Implementação do Drag & Drop |
| Zod | Validação de dados |
| Fetch API | Comunicação com a API REST |
| LocalStorage | Armazenamento alternativo local |

### Backend

- JSON Server: API REST utilizada no ambiente de desenvolvimento.

---

## Arquitetura do projeto

A aplicação utiliza uma organização baseada em componentes, contextos, hooks, entidades e serviços.

```text
src/
│
├── assets/
│   └── icon.png
│
├── components/
│   ├── CreateTaskForm.tsx
│   ├── EditTaskForm.tsx
│   ├── DroppableColumn.tsx
│   ├── KanbanStats.tsx
│   ├── TaskBoard.tsx
│   └── TaskCard.tsx
│
├── contexts/
│   ├── TasksContext.ts
│   └── TasksContextProvider.tsx
│
├── entities/
│   └── Task.ts
│
├── hooks/
│   └── useTasks.ts
│
├── services/
│   └── api.ts
│
├── App.tsx
├── index.css
└── main.tsx
```

### Organização das responsabilidades

- **Components:** elementos visuais e funcionalidades da aplicação.
- **Contexts:** gerenciamento e compartilhamento do estado global.
- **Hooks:** acesso e reutilização da lógica de estado.
- **Entities:** definição das estruturas e tipos de dados.
- **Services:** comunicação com a API e persistência alternativa.

---

## Modelo de dados

As tarefas são representadas pela seguinte interface TypeScript:

```typescript
export type TaskPriority = "low" | "medium" | "high"

export type TaskStatus = "todo" | "doing" | "done"

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  createdAt: string
  updatedAt?: string
}
```

### Status

| Status | Descrição |
|---|---|
| `todo` | Tarefa a fazer |
| `doing` | Tarefa em progresso |
| `done` | Tarefa concluída |

### Prioridades

| Prioridade | Descrição |
|---|---|
| `low` | Baixa |
| `medium` | Média |
| `high` | Alta |

---

## Executando o projeto

### Pré-requisitos

- Node.js
- npm
- Git

### 1. Clone o repositório

```bash
git clone https://github.com/pedro354/TaskManager.git
```

### 2. Acesse a pasta

```bash
cd TaskManager
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure a variável de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
VITE_API_URL=http://localhost:3000
```

Essa variável define o endereço utilizado pelo frontend para consumir a API.

### 5. Inicie a API

Em um terminal:

```bash
npm run json-server
```

### 6. Inicie a aplicação

Em outro terminal:

```bash
npm run dev
```

A aplicação estará disponível no endereço informado pelo Vite, normalmente:

```text
http://localhost:5173
```

---

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Executa a verificação TypeScript e gera o build |
| `npm run preview` | Executa uma prévia do build |
| `npm run lint` | Executa a análise estática com ESLint |
| `npm run json-server` | Inicia a API JSON Server |

---

## Conceitos aplicados

Durante o desenvolvimento foram trabalhados conceitos importantes do ecossistema React e do desenvolvimento frontend:

- Componentização e reutilização de código.
- Gerenciamento de estado com Context API.
- Desenvolvimento de Custom Hooks.
- Tipagem estática com TypeScript.
- Consumo e integração com APIs REST.
- Operações CRUD.
- Validação de formulários.
- Manipulação de eventos.
- Drag & Drop com dnd-kit.
- Organização de responsabilidades.
- Design responsivo.

---

## Objetivo do projeto

O React Kanban foi desenvolvido como projeto prático de evolução no desenvolvimento frontend, consolidando conhecimentos em React, TypeScript, gerenciamento de estado e integração com APIs REST.

Mais do que implementar operações CRUD, o objetivo foi construir uma aplicação funcional, organizada e com uma experiência de utilização consistente.

---

## Autor

**Pedro Silva**

Estudante de Engenharia de Software e desenvolvedor Fullstack JavaScript.

- GitHub: [@pedro354](https://github.com/pedro354)
- LinkedIn: [Pedro Silva](https://www.linkedin.com/in/pedrodevjs)

---

**Desenvolvido com React, TypeScript e vontade de construir coisas melhores.**