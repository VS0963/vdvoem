// src/main.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import vkBridge from '@vkontakte/vk-bridge';
import { App } from './App';

import { AppConfig } from './AppConfig';


import '@vkontakte/vkui/dist/vkui.css';



// 1. Инициализируем мост VK Bridge до рендера приложения.
// Это критически важно: пока мост не ответит, методы VK WebApp (закрытие окна, получение данных) не будут работать.
vkBridge.send('VKWebAppInit');

// 2. Находим контейнер и рендерим приложение
const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element with id "root" not found in index.html');
}

const root = createRoot(container);
root.render(
  <React.StrictMode>
    <AppConfig />
  </React.StrictMode>,
);

// 3. Подключаем Eruda (только в режиме разработки)
if (import.meta.env.MODE === 'development') {
  import('eruda')
    .then((erudaModule) => {
      // Если eruda экспортирует функцию по умолчанию, запускаем её
      if (typeof erudaModule.default === 'function') {
        erudaModule.default.init();
      } else {
        console.log('Eruda loaded successfully');
      }
    })
    .catch((error) => {
      console.warn('Failed to load Eruda (this is normal in some build setups):', error);
    });
}
