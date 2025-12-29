# 🍰 React Product Card - Sistema de Carrinho de Compras

Um projeto React moderno para exibir produtos em cards interativos com funcionalidade completa de carrinho de compras.

## 🎯 Funcionalidades

- ✅ Exibição de produtos em grid responsivo
- ✅ Adicionar/remover produtos do carrinho
- ✅ Incrementar e decrementar quantidade
- ✅ Cálculo automático de totais
- ✅ Confirmação de pedido
- ✅ Interface intuitiva e responsiva
- ✅ Estado global compartilhado entre componentes

## 🛠️ Tecnologias

- **React 18** - Biblioteca UI
- **Vite** - Build tool rápido
- **Context API** - Gerenciamento de estado global
- **CSS3** - Estilos personalizados
- **JavaScript ES6+** - Linguagem

## 📦 Instalação

```bash
# Clonar o repositório
git clone <url-do-repositorio>

# Acessar a pasta do projeto
cd REACT-PRODUCT-CARD

# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm run dev
```

## 🚀 Como Usar

### Adicionar Produto ao Carrinho

1. Clique no botão **"Add to Cart"** em qualquer produto
2. O produto será adicionado ao carrinho com quantidade 1
3. Clique novamente para incrementar a quantidade

### Gerenciar Carrinho

- **Incrementar**: Clique no botão **"+"** do produto no carrinho
- **Decrementar**: Clique no botão **"-"** do produto no carrinho
- **Remover**: Clique no botão **"✕"** ao lado do produto

### Confirmar Pedido

1. Revise os itens no carrinho
2. Clique em **"Confirm Order"**
3. Veja o resumo do pedido
4. Clique em **"Start New Order"** para começar uma nova compra

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Card/              # Componente do card do produto
│   ├── Cart/              # Carrinho de compras
│   ├── ProductList/       # Lista de produtos
│   └── Icons/             # Ícones reutilizáveis
├── context/
│   └── DataContextCreate.jsx  # Context global
├── hooks/
│   └── useData.js         # Hook customizado
├── service/
│   └── data.js            # Dados dos produtos
├── App.jsx                # Componente principal
└── index.css              # Estilos globais
```

## 🎨 Componentes Principais

### Card
Exibe um produto individual com imagem, nome, preço e botão de adicionar ao carrinho.

```jsx
<Card 
  image={product.image}
  name={product.name}
  description={product.description}
  price={product.price}
/>
```

### Cart
Gerencia o carrinho, exibe produtos adicionados, calcula totais e permite confirmação de pedido.

### ProductList
Lista todos os produtos disponíveis em um grid.

## 🔄 Fluxo de Dados

```
ProductList (Card)
    ↓ (onClick Add to Cart)
setProducts (atualiza quantity)
    ↓ (Context)
Cart (lê products)
    ↓ (useEffect)
setCart (filtra products com quantity >= 1)
    ↓ (renderiza items)
Exibe no carrinho
```

## 📱 Responsividade

O projeto é totalmente responsivo e funciona em:
- 📱 Dispositivos móveis
- 💻 Tablets
- 🖥️ Desktops

## 🎨 Variáveis CSS

O projeto utiliza variáveis CSS para tema:

```css
--card: #fff    /* Cor de fundo dos cards */
--radius: 8px   /* Raio das bordas */
--shadow: ...   /* Sombra dos elementos */
```

## 📊 Dados dos Produtos

Os produtos são armazenados em `src/service/data.js` com a seguinte estrutura:

```javascript
{
  id: number,
  name: string,
  category: string,
  price: number,
  image: string,
  description: string,
  quantity: number
}
```

## 🔧 Scripts Disponíveis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Lint de código
npm run lint
```

