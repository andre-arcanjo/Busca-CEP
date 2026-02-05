# 📮 Busca CEP

Aplicação web para consulta de CEPs utilizando a API ViaCEP. Desenvolvida com React.

## 🚀 Tecnologias

- **React 19** - Biblioteca para construção de interfaces
- **TypeScript** - Superset JavaScript com tipagem estática
- **Vite** - Build tool e dev server ultrarrápido
- **TanStack Query** - Gerenciamento de estado assíncrono e cache
- **React Hook Form** - Gerenciamento de formulários performático
- **Zod** - Validação de schemas e dados
- **Tailwind CSS 4** - Framework CSS utility-first

## ✨ Funcionalidades

- ✅ Busca de endereços por CEP
- ✅ Validação de entrada (apenas números, 8 dígitos)
- ✅ Tratamento de erros (CEP inválido ou não encontrado)
- ✅ Estados de loading durante a busca
- ✅ Exibição completa dos dados do endereço
- ✅ Interface responsiva e moderna

## 📋 Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/andre-arcanjo/Busca-CEP.git
cd exercicio-cep
```

2. Instale as dependências:
```bash
npm install
```

## 🎮 Como usar

### Modo de desenvolvimento
```bash
npm run dev
```
A aplicação estará disponível em `http://localhost:5173`

### Build de produção
```bash
npm run build
```

### Preview do build
```bash
npm run preview
```

## 📁 Estrutura do projeto

```
src/
├── components/
│   ├── Main/           # Container principal
│   ├── SearchCep/      # Componente de busca e exibição
│   └── Title/          # Título da página
├── hooks/
│   └── fetchCeps.ts    # Hook customizado com TanStack Query
├── types/
│   └── types.ts        # Interfaces TypeScript
└── styles/
    └── globals.css     # Estilos globais
```

## 🔍 Como funciona

1. O usuário insere um CEP de 8 dígitos no formulário
2. O formulário valida a entrada usando Zod
3. Ao submeter, a aplicação faz uma requisição para a API ViaCEP
4. Os dados são cacheados pelo TanStack Query
5. O endereço completo é exibido na tela

## 🌐 API utilizada

Este projeto utiliza a [ViaCEP](https://viacep.com.br/), uma API gratuita para consulta de CEPs brasileiros.

## 📝 Validações

- CEP deve conter exatamente 8 dígitos
- Apenas números são permitidos
- Mensagens de erro claras para o usuário

## 🎨 Estilização

O projeto utiliza Tailwind CSS para estilização, com classes utilitárias que proporcionam:
- Design responsivo
- Feedback visual nos estados (hover, loading, error)
- Layout centralizado e organizado

