import React, { useState } from 'react';

const Test = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ padding: '50px' }}>
      {/* Родительский контейнер, который объединяет кнопку и меню */}
      <div 
        onMouseEnter={() => setIsOpen(true)}    // Мышь зашла - открываем
        onMouseLeave={() => setIsOpen(false)}   // Мышь ушла - закрываем
        style={{ display: 'inline-block' }}
      >
        {/* Кнопка */}
        <button style={{ padding: '10px 20px', background: 'blue', color: 'white' }}>
          Наведи на меня
        </button>

        {/* Меню (появляется сверху) */}
        {isOpen && (
          <div style={{
            position: 'absolute',
            top: '0',        // Появляется сверху от кнопки
            marginBottom: '5px',
            background: 'black',
            border: '1px solid black',
            padding: '10px',
            minWidth: '150px'
          }}>
            <div>Пункт 1</div>
            <div>Пункт 2</div>
            <div>Пункт 3</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Test;