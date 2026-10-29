// src/utils/vkBridge.js

import bridge from '@vkontakte/vk-bridge';

export const openDocument = async (url) => {
  try {
    // Автоматически подставляем текущий адрес приложения
    const fullUrl = `${window.location.origin}${url}`;
    
    await bridge.send('VKWebAppOpenLink', {
      link: fullUrl
    });
  } catch (e) {
    // Если не сработало — открываем в браузере
    window.open(`${window.location.origin}${url}`, '_blank');
  }
};

export const sendApplication = async (name, contact, email) => {
  try {
    const user = await bridge.send('VKWebAppGetUserInfo');

    const application = {
      vk_id: user.id,
      name: name,
      contact: contact,
      email: email,
      timestamp: Date.now()
    };

    console.log('Заявка отправлена:', application);
    return { success: true };
  } catch (e) {
    console.error('Ошибка отправки заявки:', e);
    return { success: false, error: e };
  }
};