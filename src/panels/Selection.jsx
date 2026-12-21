import { useEffect, useState } from 'react';
import { Panel, PanelHeader, Group, Div, Text, Button, Spinner } from '@vkontakte/vkui';

import bridge from '@vkontakte/vk-bridge';

const API_URL = 'https://vdvoem-api-vasal2025.msk1.amvera.tech';
const LAUNCH = window.location.search;
const PRICE_LABEL = '19 ₽';

export const Selection = ({ id, go }) => {
  const [candidates, setCandidates] = useState(null); // null = ещё грузится
  const [vkUserId, setVkUserId] = useState(null);
  const [selected, setSelected] = useState(null);     // открытая карточка
  const [cardData, setCardData] = useState(null);     // данные карточки с сервера
  const [paid, setPaid] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // при открытии экрана: получаем id пользователя и список заявок
  useEffect(() => {
    bridge.send('VKWebAppGetUserInfo')
      .then(u => setVkUserId(String(u.id)))
      .catch(e => console.error('UserInfo error:', e));
    fetch(`${API_URL}/applications${LAUNCH}`)
      .then(r => r.json())
      .then(d => setCandidates(d.candidates || []))
      .catch(e => {
        console.error('Applications error:', e);
        setError('Не удалось загрузить список');
        setCandidates([]);
      });
  }, []);

  // открыть карточку: сначала проверяем оплату
  const openCandidate = async (c) => {
    if (!vkUserId) return;
    setBusy(true);
    setError('');
    try {
      const check = await fetch(`${API_URL}/check-payment${LAUNCH}`).then(r => r.json());
      if (check.paid) {
        const full = await fetch(`${API_URL}/candidate/${c.id ?? c.vkUserId}${LAUNCH}`).then(r => r.json());
        setCardData(full);
        setPaid(true);
      } else {
        setCardData(c);
        setPaid(false);
      }
      setSelected(c);
    } catch (e) {
      console.error(e);
      setError('Ошибка соединения с сервером');
    }
    setBusy(false);
  };

  // оплата: сервер возвращает confirmationUrl ЮKassa, открываем его
  const handlePayment = async () => {
    if (!vkUserId) return;
    setBusy(true);
    try {
      const r = await fetch(`${API_URL}/create-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vkUserId })
      }).then(res => res.json());

      if (r.confirmationUrl) {
        window.open(r.confirmationUrl, '_blank');
      } else {
        setError('Не удалось создать платёж');
      }
    } catch (e) {
      console.error(e);
      setError('Ошибка оплаты');
    }
    setBusy(false);
  };

  // «Я оплатил» — перепроверяем и, если оплата дошла, перезагружаем карточку
  const recheckPayment = async () => {
    if (!vkUserId || !selected) return;
    setBusy(true);
    try {
      const check = await fetch(`${API_URL}/check-payment${LAUNCH}`).then(r => r.json());
      if (check.paid) {
        const full = await fetch(`${API_URL}/candidate/${selected.id}${LAUNCH}`).then(r => r.json());
        setCardData(full);
        setPaid(true);
      } else {
        setError('Оплата пока не найдена. Если платёж только что прошёл — подожди минуту и нажми ещё раз.');
      }
    } catch (e) {
      setError('Ошибка соединения с сервером');
    }
    setBusy(false);
  };

  const backToList = () => {
    setSelected(null);
    setCardData(null);
    setPaid(false);
    setError('');
  };

  // ===== карточка кандидата =====
  if (selected && cardData) {
    return (
      <Panel id={id}>
        <PanelHeader>Профиль</PanelHeader>
        <Group>
          <Div>
            <Text style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}>
              {cardData.name || 'Без имени'}
            </Text>
            {paid ? (
              <>
                <div style={{ fontSize: 15, marginBottom: 6 }}>
                  📞 Контакт: <b>{cardData.contact || 'не указан'}</b>
                </div>
                <div style={{ fontSize: 15, marginBottom: 6 }}>
                  ✉️ Email: <b>{cardData.email || 'не указан'}</b>
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 15, marginBottom: 12, color: 'var(--vkui--color_text_secondary)' }}>
                  🔒 Контакты скрыты. Чтобы открыть телефон и email этого кандидата, нужно оплатить подборку — {PRICE_LABEL}.
                </div>
                <Button size="l" stretched mode="primary" onClick={handlePayment} disabled={busy}>
                  {busy ? 'Секунду…' : `Открыть контакты за ${PRICE_LABEL}`}
                </Button>
                <div style={{ marginTop: 8 }}>
                  <Button size="l" stretched mode="secondary" onClick={recheckPayment} disabled={busy}>
                    Я оплатил — проверить
                  </Button>
                </div>
              </>
            )}
            {error && (
              <div style={{ marginTop: 12, fontSize: 13, color: '#E64646' }}>{error}</div>
            )}
            <div style={{ marginTop: 16 }}>
              <Button size="l" stretched mode="tertiary" onClick={backToList}>
                ← К списку кандидатов
              </Button>
            </div>
          </Div>
        </Group>
      </Panel>
    );
  }

  // ===== список кандидатов =====
  return (
    <Panel id={id}>
      <PanelHeader>Кандидаты</PanelHeader>
      <Group>
        {candidates === null && (
          <Div style={{ textAlign: 'center' }}><Spinner size="large" /></Div>
        )}

        {candidates !== null && candidates.length === 0 && (
          <Div>
            <Text style={{ color: 'var(--vkui--color_text_secondary)' }}>
              Пока заявок нет. Пройди тест — и твоя заявка появится здесь.
            </Text>
          </Div>
        )}

        {candidates !== null && candidates.map((c) => (
  <Div
    key={c.id}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 16px',
      borderBottom: '1px solid var(--vkui--color_separator)',
      cursor: 'pointer',
    }}
    onClick={() => openCandidate(c)}
  >
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #4986CC 0%, #2688EB 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontSize: 18,
        fontWeight: 600,
        flexShrink: 0,
      }}
    >
      {(c.name || '?').charAt(0)}
    </div>

    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 16, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {c.name || 'Без имени'}
      </div>
      <div style={{ fontSize: 13, color: 'var(--vkui--color_text_secondary)', marginTop: 2 }}>
        {c.city || 'Город не указан'}
      </div>
    </div>

    <div style={{ fontSize: 20, color: 'var(--vkui--color_text_secondary)' }}>›</div>
  </Div>
))}

        {error && candidates !== null && candidates.length > 0 && (
          <Div><Text style={{ color: '#E64646', fontSize: 13 }}>{error}</Text></Div>
        )}
      </Group>
    </Panel>
  );
};
