// src/panels/Consent.jsx

import React, { useState } from 'react';
import {
  Panel, PanelHeader, Group, Div, Text, Checkbox, Button, Spacing, Link, FormItem, Input
} from '@vkontakte/vkui';
import { openDocument, sendApplication } from '../utils/vkBridge';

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
      // Если нажали на кнопку, показываем все ошибки
      setTouched({ name: true, contact: true, email: true });
      return;
    }

    await sendApplication(name, contact, email);
    go('test');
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
          top="Email (для чека)" 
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
            placeholder="you@example.com" 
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
                Заполните все поля корректно и подтвердите согласия
              </Text>
            </>
          )}
        </Div>
      </Group>
    </Panel>
  );
};