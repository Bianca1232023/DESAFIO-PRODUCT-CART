import './App.css'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import { DataProvider } from './context/DataContext'


function App() {
  return (
    <DataProvider>
      <div className="app-wrapper">
        <header className="app-header">
          <h1>Desserts</h1>
        </header>

        <main className="app-main">
          <ProductList />
          <aside className="sidebar">
            <Cart />
          </aside>
        </main>
      </div>
    </DataProvider>
  )
}

export default App
