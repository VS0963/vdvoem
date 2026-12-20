import bridge from '@vkontakte/vk-bridge';

export const sendApplication = async (payload) => {
  try {
    const response = await fetch('https://vdvoem-api-vasal2025.msk1.amvera.tech/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Network response was not ok: \${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Ошибка в sendApplication:', error);
    throw error;
  }
};
