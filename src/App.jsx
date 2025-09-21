import React from 'react';
import Header from './components/Header';
import Board from './components/Board';

function App() {
  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Header />
      <main>
        <Board />
      </main>
    </div>
  );
}

export default App;
