// src/panels/Consent.jsx

import React, { useState } from 'react';
import {
  Panel, PanelHeader, Group, Div, Text, Checkbox, Button, Spacing, Link, FormItem, Input
} from '@vkontakte/vkui';
import bridge from '@vkontakte/vk-bridge';
import { sendApplication } from '../utils/vkBridge';

export const Consent = ({ id, go }) => {
  const [offer, setOffer] = useState(false);
  const [pd, setPd] = useState(false);
  const [special, setSpecial] = useState(false);
  const [informed, setInformed] = useState(false);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');

  // Состояние для отображения ошибок
  const [touched, setTouched] = useState({ name: false, contact: false, email: false });

  const allChecked = offer && pd && special && informed;

  // ВАЛИДАЦИЯ ПОЛЕЙ
  // Имя: только буквы (рус/англ), пробел, дефис. От 2 до 50 символов
  const isNameValid = /^[a-zA-Zа-яА-ЯёЁ\s-]{2,50}$/.test(name.trim());
  
  // Контакт: телефон (+ и 10-15 цифр) ИЛИ юзернейм (@ и буквы/цифры)
  const isPhoneValid = /^\+?[0-9]{10,15}$/.test(contact.trim());
  const isUsernameValid = /^@[a-zA-Z0-9_]{3,}$/.test(contact.trim());
  const isContactValid = isPhoneValid || isUsernameValid;

  // Email: стандартный формат (только латиница)
  const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim());

  const canContinue = allChecked && isNameValid && isContactValid && isEmailValid;
  const handleContinue = async () => {
    if (!canContinue) {
      setTouched({ name: true, contact: true, email: true });
      return;
    }

    try {
      // Пытаемся получить юзера, но если не получается - не падаем
      let userId = 'unknown';
      try {
        const user = await bridge.send('VKWebAppGetUserInfo');
        if (user && user.id) {
          userId = user.id;
        }
      } catch (vkError) {
        console.warn("Не удалось получить данные VK пользователя:", vkError);
        // Продолжаем без ID, чтобы не ломать сценарий
      }

      const consentPayload = {
  vk_user_id: userId,
  vkUserId: typeof userId === 'number' ? userId : (Number(new URLSearchParams(window.location.search).get('vk_user_id')) || null),
  name: name.trim(),
  contact: contact.trim(),
  email: email.trim(),
  consents: {
    offer: offer,
    personal_data: pd,
    special_categories: special,
    informed_consent: informed,
  },
  timestamp: new Date().toISOString(),
  consent_version: "v1.0"
};


      console.log('Данные для отправки:', consentPayload);

      // Отправляем
      await sendApplication(consentPayload);

      // Переходим
      go('test');

    } catch (error) {
      console.error('Детальная ошибка при сохранении согласия:', error);
      alert('Произошла ошибка. Попробуйте еще раз.');
    }
  };

  return (
    <Panel id={id}>
      <PanelHeader>Перед началом</PanelHeader>

      <Group>
        <Div>
          <Text weight="1" style={{ fontSize: 18, marginBottom: 8 }}>
            Пожалуйста, ознакомьтесь с документами
          </Text>
          <Text style={{ color: 'var(--vkui--color_text_secondary)' }}>
            Это обязательное условие. Без вашего согласия мы не можем начать работу,
            потому что тест затрагивает личные темы.
          </Text>
        </Div>
      </Group>

      <Group>
        <Div>
          <Text weight="2" style={{ marginBottom: 4 }}>1. Публичная оферта</Text>
          <Link
            href={`${window.location.origin}/offer.html`}
            target="_blank"
            style={{ fontSize: 14, cursor: 'pointer' }}
          >
            Открыть текст оферты
          </Link>
          <Spacing size={8} />
          <Checkbox checked={offer} onChange={(e) => setOffer(e.target.checked)}>
            Я принимаю условия оферты
          </Checkbox>
        </Div>

        <Div>
          <Text weight="2" style={{ marginBottom: 4 }}>2. Согласие на обработку ПД</Text>
          <Link
            href={`${window.location.origin}/pd.html`}
            target="_blank"
            style={{ fontSize: 14, cursor: 'pointer' }}
          >
            Открыть текст согласия
          </Link>
          <Spacing size={8} />
          <Checkbox checked={pd} onChange={(e) => setPd(e.target.checked)}>
            Я даю согласие на обработку персональных данных
          </Checkbox>
        </Div>

        <Div>
          <Text weight="2" style={{ marginBottom: 4 }}>3. Согласие на спецкатегории ПД</Text>
          <Link
            href={`${window.location.origin}/special.html`}
            target="_blank"
            style={{ fontSize: 14, cursor: 'pointer' }}
          >
            Открыть текст согласия
          </Link>
          <Spacing size={8} />
          <Checkbox checked={special} onChange={(e) => setSpecial(e.target.checked)}>
            Я даю согласие на обработку сведений о здоровье и эмоциях
          </Checkbox>
        </Div>

        <Div>
          <Text weight="2" style={{ marginBottom: 4 }}>4. Информированное согласие</Text>
          <Link
            href={`${window.location.origin}/informed.html`}
            target="_blank"
            style={{ fontSize: 14, cursor: 'pointer' }}
          >
            Открыть текст
          </Link>
          <Spacing size={8} />
          <Checkbox checked={informed} onChange={(e) => setInformed(e.target.checked)}>
            Я ознакомлен(а) с границами работы
          </Checkbox>
        </Div>
      </Group>

      <Group>
        <Div>
          <Text weight="1" style={{ fontSize: 16, marginBottom: 8 }}>Ваши контакты для связи</Text>
        </Div>
        
        <FormItem 
          top="Ваше имя" 
          status={touched.name && !isNameValid ? "error" : "default"}
          bottom={touched.name && !isNameValid ? "Только буквы, от 2 до 50 символов" : null}
        >
          <Input 
            value={name} 
            onChange={(e) => {
              setName(e.target.value);
              setTouched(prev => ({ ...prev, name: true }));
            }} 
            onBlur={() => setTouched(prev => ({ ...prev, name: true }))}
            placeholder="Как к вам обращаться" 
          />
        </FormItem>

        <FormItem 
          top="Телефон или мессенджер" 
          status={touched.contact && !isContactValid ? "error" : "default"}
          bottom={touched.contact && !isContactValid ? "Введите номер (+79001234567) или @username" : null}
        >
          <Input 
            value={contact} 
            onChange={(e) => {
              setContact(e.target.value);
              setTouched(prev => ({ ...prev, contact: true }));
            }} 
            onBlur={() => setTouched(prev => ({ ...prev, contact: true }))}
            placeholder="+7 ... или @username" 
          />
        </FormItem>

        <FormItem 
          top="Ваша почта (для связи)"
          status={touched.email && !isEmailValid ? "error" : "default"}
          bottom={touched.email && !isEmailValid ? "Введите корректный email (только латиница)" : null}
        >
          <Input 
            value={email} 
            onChange={(e) => {
              setEmail(e.target.value);
              setTouched(prev => ({ ...prev, email: true }));
            }} 
            onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
            placeholder="Введите ваш email" 
            type="email"
          />
        </FormItem>
      </Group>

      <Group>
        <Div>
          <Button size="l" stretched mode="primary" disabled={!canContinue} onClick={handleContinue}>
            Продолжить
          </Button>
          {!canContinue && (
            <>
              <Spacing size={8} />
              <Text style={{ color: 'var(--vkui--color_text_secondary)', fontSize: 13, textAlign: 'center' }}>
                Ваши данные защищены и не передаются третьим лицам
              </Text>
            </>
          )}
        </Div>
      </Group>
    </Panel>
  );
};