import { Header } from './components/Header';
import { Container } from './components/Container';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Container />
      </main>
    </div>
  );
}