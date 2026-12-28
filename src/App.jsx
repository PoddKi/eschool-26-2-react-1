import { Header } from './components/Header';
import { Container } from './components/Container';
import { BookOrder } from './components/BookOrder';
import { CardsControlled } from './components/CardsControlled';
import { CardsUncontrolled } from './components/CardsUncontrolled';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Container />
        <BookOrder />
        <CardsControlled />
        <CardsUncontrolled />
      </main>
    </div>
  );
}