// src/panels/Application.jsx
import React, { useState } from 'react';
import {
  Panel,
  PanelHeader,
  PanelHeaderBack,
  Group,
  Div,
  FormItem,
  Input,
  Button,
  Text,
  Spacing,
} from '@vkontakte/vkui';

const FORM_API_URL = 'https://functions.yandexcloud.net/d4etm2ou7quirbtfvivir';

const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export const Application = ({ id, go, user }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Форма заполнена, если есть имя, контакт и корректный email
  const formFilled = name.trim() !== '' && contact.trim() !== '' && isValidEmail(email);

  const handleSubmit = async (e) => {
    setSending(true);
    setErrorMsg('');

    // Простая валидация: все поля заполнены, email корректен
    const isValid = name.trim() !== '' && contact.trim() !== '' && isValidEmail(email.trim());
    if (!isValid) {
      setErrorMsg('Пожалуйста, заполните все поля корректно');
      setSending(false);
      return;
    }

  const testLocal = localStorage.getItem('test_answers');
  const testAnswers = testLocal ? JSON.parse(testLocal) : {};

  // Вычисляем vkUserId гарантированно: либо из user.id, либо из launch-параметров
const rawVkUserId = user?.id ?? Number(new URLSearchParams(window.location.search).get('vk_user_id'));
const vkUserId = typeof rawVkUserId === 'number' && rawVkUserId > 0 ? rawVkUserId : null;

const payload = {
  user_id: user?.id ?? null,
  vkUserId: vkUserId,       // теперь поле точно есть в JSON: либо число, либо null
  name: name.trim(),
  contact: contact.trim(),
  email: email.trim(),
  timestamp: new Date().toISOString(),
  source: 'vk-mini-app-dating',
  answers: testAnswers,
};

console.log('--- PAYLOAD ---', payload);
console.log('--- RAW JSON ---', JSON.stringify(payload));



    try {
      const response = await fetch(FORM_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));
      console.log('Статус ответа:', response.status);
      console.log('Ответ функции:', data);

      if (response.ok && data.status === 'OK') {
        setDone(true);
      } else {
        console.error('Функция вернула ошибку:', data);
        setErrorMsg('Не удалось отправить заявку. Попробуйте позже.');
      }
    } catch (err) {
      console.error('Ошибка сети при отправке:', err);
      setErrorMsg('Ошибка соединения. Проверьте интернет и попробуйте снова.');
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <Panel id={id}>
        <PanelHeader>Запись на сессию</PanelHeader>
        <Group>
          <Div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
            <div style={{ fontSize: 22, fontWeight: 500, marginBottom: 12 }}>
              Заявка отправлена{name ? `, ${name.trim()}` : ''}!
            </div>
            <Text style={{ color: '#666', marginBottom: 16 }}>
              Мы свяжемся с вами в ближайшее время, чтобы согласовать время сессии с психологом.
            </Text>
            {user?.id && (
              <Text style={{ color: '#999', fontSize: 13, marginBottom: 24 }}>
                Ваш ID: {user.id}
              </Text>
            )}
            <Button size="l" stretched mode="primary" onClick={() => go('match')}>
              Вернуться к совместимости
            </Button>
          </Div>
        </Group>
      </Panel>
    );
  }

  return (
    <Panel id={id}>
      <PanelHeader
        before={<PanelHeaderBack onClick={() => go('match')} />}
      >
        Запись на сессию
      </PanelHeader>

      <Group>
        <Div>
          <Text weight="1" style={{ fontSize: 18, marginBottom: 8 }}>
            Оставьте заявку
          </Text>
          <Text style={{ color: '#666' }}>
            Мы свяжемся с вами, чтобы согласовать время сессии с психологом.
          </Text>
        </Div>

        <Group>
          <FormItem top="Ваше имя">
            <Input
              value={name}
              onChange={(e) => { setName(e.target.value); setErrorMsg(''); }}
              placeholder="Как к вам обращаться?"
            />
          </FormItem>

          <FormItem top="Телефон или мессенджер для связи">
            <Input
              value={contact}
              onChange={(e) => { setContact(e.target.value); setErrorMsg(''); }}
              placeholder="+7 ... или @username"
            />
          </FormItem>

          <FormItem top="Email (для чека)">
            <Input
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErrorMsg(''); }}
              placeholder="you@example.com"
              type="email"
            />
          </FormItem>
        </Group>

        <Group>
          <Div>
            <Button
              size="l"
              stretched
              mode="primary"
              disabled={!formFilled || sending}
              onClick={handleSubmit}
              loading={sending}
            >
              Записаться на сессию
            </Button>
            {formFilled && <Spacing size={8} />}
            {!formFilled && (
              <Text style={{ color: '#888', fontSize: 13, textAlign: 'center' }}>
                Заполните имя, контакт и корректный email
              </Text>
            )}
            {errorMsg && (
              <Text style={{ color: '#e64646', fontSize: 13, textAlign: 'center', marginTop: 8 }}>
                {errorMsg}
              </Text>
            )}
          </Div>
        </Group>
      </Group>
    </Panel>
  );
};

