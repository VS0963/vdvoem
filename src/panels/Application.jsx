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
import { sendApplication } from '../utils/vkBridge';

export const Application = ({ id, go }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  // Форма заполнена, если есть имя и контакт
  const formFilled = name.trim() && contact.trim();
  const canSubmit = formFilled && !sending;

  const handleSubmit = async () => {
    setSending(true);
    const result = await sendApplication(name, contact, email);
    setSending(false);
    if (result.success) {
      setDone(true);
    } else {
      alert('Не удалось отправить заявку: ' + (result.error || 'попробуйте позже'));
    }
  };

  if (done) {
    return (
      <Panel id={id}>
        <PanelHeader>Запись на сессию</PanelHeader>
        <Group>
          <Div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <Text weight="1" style={{ fontSize: 22, marginBottom: 12 }}>
              ✅ Заявка отправлена!
            </Text>
            <Text style={{ color: '#666', marginBottom: 24 }}>
              Мы свяжемся с вами в ближайшее время, чтобы согласовать время сессии.
            </Text>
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
      <PanelHeader before={<PanelHeaderBack onClick={() => go('match')} />}>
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
      </Group>

      <Group>
        <FormItem top="Ваше имя">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Как к вам обращаться"
          />
        </FormItem>

        <FormItem top="Телефон или мессенджер для связи">
          <Input
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="+7 ... или @username"
          />
        </FormItem>

        <FormItem top="Email (для чека)">
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            disabled={!canSubmit}
            onClick={handleSubmit}
            loading={sending}
          >
            Записаться на сессию
          </Button>
          {!formFilled && (
            <>
              <Spacing size={8} />
              <Text style={{ color: '#888', fontSize: 13, textAlign: 'center' }}>
                Заполните имя и контакт для связи
              </Text>
            </>
          )}
        </Div>
      </Group>
    </Panel>
  );
};