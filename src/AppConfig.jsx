import React from 'react';
// Если на этих двух импортах будет ошибка сборки — удали их и теги-обёртки (см. ниже)
import { ConfigProvider, AdaptivityProvider, AppRoot } from '@vkontakte/vkui';
import { RouterProvider } from '@vkontakte/vk-mini-apps-router';
import { router } from './routes';
import { App } from './App';


export const AppConfig = () => {
  return (
    <ConfigProvider>
      <AdaptivityProvider>
        <AppRoot>
          <RouterProvider router={router}>
            <App />
          </RouterProvider>
        </AppRoot>
      </AdaptivityProvider>
    </ConfigProvider>
  );
};
