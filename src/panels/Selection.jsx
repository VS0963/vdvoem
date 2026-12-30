import { useEffect, useState, useCallback } from 'react';
import { Panel, PanelHeader, Group, Div, Text, Button, Spinner } from '@vkontakte/vkui';
import bridge from '@vkontakte/vk-bridge';
const API_URL = 'https://vdvoem-api-vasal2025.msk1.amvera.tech';
const PRICE_LABEL = '995₽';
const CARD_SHADOW = '0 2px 10px rgba(120, 90, 40, 0.08)';
const GOLD = 'linear-gradient(135deg, #e8d9a0 0%, #c9a227 100%)';

const CAVEAT = 'Процент — это оценка по ответам теста, а не гарантия. Настоящая совместимость измеряется живым общением, а не формулой.';

export const Selection = ({ id, go }) => {
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  // vkUserId: сначала из URL (быстро), иначе — через bridge (fallback)
  const [vkUserId, setVkUserId] = useState(() => {
    const p = new URLSearchParams(window.location.search);
    return p.get('vk_user_id') || p.get('vkUserId') || null;
  });

  useEffect(() => {
    if (vkUserId) return;
    bridge.send('VKWebAppGetUserInfo')
      .then(u => { if (u?.id) setVkUserId(String(u.id)); })
      .catch(e => console.error('UserInfo error:', e));
  }, [vkUserId]);

  const load = useCallback(async () => {
    if (!vkUserId) return;
    try {
      setError(null);
      const r = await fetch(`${API_URL}/api/selection?vkUserId=${vkUserId}`);
      const json = await r.json();
      setData(json);
    } catch (e) {
      console.error('selection error:', e);
      setError('Не удалось загрузить подборку. Попробуйте ещё раз.');
    }
  }, [vkUserId]);

  useEffect(() => { load(); }, [load]);

  const handlePayment = async () => {
    if (!vkUserId) return;
    setBusy(true);
    try {
      const r = await fetch(`${API_URL}/create-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vkUserId }),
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

  return (
    <Panel id={id}>
      <PanelHeader>Кандидаты</PanelHeader>

      <Group style={{ background: 'linear-gradient(180deg, #fdf9f2 0%, #f7f1e6 100%)' }}>
        {!data && !error && <Div style={{ textAlign: 'center' }}><Spinner size="large" /></Div>}
        {error && <Div><Text style={{ color: '#E64646', fontSize: 13 }}>{error}</Text></Div>}

        {/* ДО ОПЛАТЫ: 4 превью */}
       {data?.mode === 'preview' && (
       <Div style={{ padding: 12 }}>
{data.previews.map((c, i) => (
  <div key={c.id} style={{
    background: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    boxShadow: CARD_SHADOW,
    border: '1px solid rgba(201, 162, 39, 0.18)'
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Text style={{ fontWeight: 600, fontSize: 17 }}>{c.name}</Text>
      <span style={{
        background: GOLD,
        color: '#4a3a00',
        fontSize: 11,
        fontWeight: 700,
        padding: '3px 10px',
        borderRadius: 10
      }}>
        НЕДЕЛЯ {i + 1}
      </span>
    </div>
    <div style={{
      marginTop: 10,
      fontSize: 14,
      color: 'var(--vkui--color_text_secondary)'
    }}>
      Совместимость: <b>{c.matchPercent !== null ? c.matchPercent + '%' : '—'}</b>
    </div>
    <div style={{
      marginTop: 8,
      fontSize: 13,
      color: '#8a7a5a',
      background: 'linear-gradient(135deg, #faf6ee 0%, #f5ecd8 100%)',
      borderRadius: 10,
      padding: '8px 10px'
    }}>
      🔒 Контакты откроются на {i + 1}-й неделе подписки
    </div>
  </div>
))}
<Text style={{
  fontSize: 13,
  color: 'var(--vkui--color_text_secondary)',
  textAlign: 'center',
  display: 'block',
  padding: '4px 8px'
}}>{CAVEAT}</Text>
<div style={{ marginTop: 12 }}>
  <Button size="l" stretched mode="primary" onClick={handlePayment} disabled={busy}>
    {busy ? 'Секунду…' : `Открыть контакты за ${PRICE_LABEL}`}
  </Button>
</div>
</Div>
)}


        {/* ПОСЛЕ ОПЛАТЫ: 1 кандидат в неделю */}
       {/* ПОСЛЕ ОПЛАТЫ: 4 в списке, контакты по 1 в неделю */}
{data?.mode === 'paid' && (
  <>
    <Div>
      <Text style={{ fontSize: 13, color: 'var(--vkui--color_text_secondary)' }}>
        Кандидат {data.weekIndex} из {data.weeksTotal} · неделя подписки
      </Text>
    </Div>

    {data.candidates.map((c, i) => (
      <div
        key={c.id}
        style={{
          padding: '12px 16px',
          borderBottom: '1px solid var(--vkui--color_separator_primary)',
        }}
      >
        <Text style={{ fontWeight: 600, fontSize: 17 }}>{c.name}</Text>

<div style={{ fontSize: 12, marginTop: 2, color: 'var(--vkui--color_text_secondary)' }}>
  Ориентир, не гарантия. Оценка по ответам теста.
</div>
        {c.open ? (
          <>
            <div style={{ fontSize: 15, marginTop: 8 }}>
              📞 Контакт: <b>{c.contact || 'не указан'}</b>
            </div>
            <div style={{ fontSize: 15, marginTop: 4 }}>
              ✉️ Email: <b>{c.email || 'не указан'}</b>
            </div>
          </>
        ) : (
          <div style={{ fontSize: 13, marginTop: 6, color: 'var(--vkui--color_text_secondary)' }}>
            🔒 Контакты откроются на {i + 1}-й неделе
          </div>
        )}
      </div>
    ))}
   <div style={{ fontSize: 12, marginTop: 4, color: 'var(--vkui--color_text_secondary)' }}>
  Ориентир, не гарантия. Оценка по 12 ключам: ценности, конфликты, эмоции, финансы, досуг, профиль, семья, близость, прошлое, готовность, развитие, творчество.
</div>
    {data.daysToNext !== null && (
      <Div>
        <Text style={{ fontSize: 13, color: 'var(--vkui--color_text_secondary)' }}>
          Следующий кандидат откроется через {data.daysToNext} дн.
        </Text>
      </Div>
    )}
  </>
)}

        {/* ЛИМИТ: все 4 выданы */}
        {data?.mode === 'limit' && (
          <Div>
            <Text style={{ fontSize: 15 }}>
              Все {data.weeksTotal} кандидата этого месяца уже открыты. Новая подборка — со следующего месяца.
            </Text>
          </Div>
        )}
      </Group>

      <Group>
        <Div>
          <Button size="l" stretched mode="secondary" onClick={() => go('result')}>
            ← К результату теста
          </Button>
        </Div>
      </Group>
    </Panel>
  );
};