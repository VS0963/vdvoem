// src/components/SignupButton.jsx

import React from 'react';
import { Button, Div } from '@vkontakte/vkui';

const VK_CHAT_URL = 'https://vk.me/vasal44'; 
const MAX_CHAT_URL = 'https://max.ru/vadim_sviridov';

const openExternalLink = (url) => {
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('target', '_blank');
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const SignupButton = ({ label = 'Обсудить зоны риска с экспертом' }) => {
  // Стили для увеличения кнопок
  const bigButtonStyle = {
    fontSize: '18px',      // Крупный шрифт
    fontWeight: 'bold',    // Жирный текст
    height: '56px',        // Высокая кнопка (стандарт 48px)
    borderRadius: '12px',  // Более скругленные углы
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)' // Легкая тень для объема
  };

  return (
    <Div style={{ padding: '0 16px' }}>
      {/* Кнопка ВК */}
      <Button 
        size="l" 
        stretched 
        mode="primary" 
        onClick={() => openExternalLink(VK_CHAT_URL)}
        style={bigButtonStyle}
      >
      Написать в VK
      </Button>
      
      {/* Кнопка MAX */}
      <div style={{ marginTop: 12 }}>
        <Button 
          size="l" 
          stretched 
          mode="secondary" 
          onClick={() => openExternalLink(MAX_CHAT_URL)}
          style={{ ...bigButtonStyle, boxShadow: 'none' }} // Убираем тень для вторичной кнопки
        >
        Написать в MAX
        </Button>
      </div>
    </Div>
  );
};