// src/panels/Selection.jsx

import React, { useState, useEffect } from 'react';
import { Panel, PanelHeader, Group, Div, Text } from '@vkontakte/vkui';
import { CANDIDATES } from '../data/candidates';

export const Selection = ({ id, go, answers, setSelectedCandidate }) => {
  // Объявляем переменные, которых не хватало
  const [hasPaid, setHasPaid] = useState(false);
  const [nextCandidateDate, setNextCandidateDate] = useState(null);
  const [canShowNew, setCanShowNew] = useState(true);

  // Проверяем подписку и дату последнего показа
  useEffect(() => {
    const savedEnd = localStorage.getItem('subscription_end');
    if (savedEnd) {
      const endDate = parseInt(savedEnd);
      if (Date.now() < endDate) {
        setHasPaid(true);
      }
    }

    const lastShown = localStorage.getItem('last_candidate_shown');
    if (lastShown) {
      const lastDate = parseInt(lastShown);
      const daysPassed = (Date.now() - lastDate) / (1000 * 60 * 60 * 24);
      
      if (daysPassed < 7) {
        setCanShowNew(false);
        const nextDate = new Date(lastDate + 7 * 24 * 60 * 60 * 1000);
        setNextCandidateDate(nextDate);
      }
    }
  }, []);

  // Логика выбора кандидатов
  let profilesWithMatch = [];

  if (!hasPaid) {
    profilesWithMatch = CANDIDATES;
  } else if (canShowNew) {
    const shownIds = JSON.parse(localStorage.getItem('shown_candidates') || '[]');
    const nextCandidate = CANDIDATES.find(c => !shownIds.includes(c.id));
    
    if (nextCandidate) {
      profilesWithMatch = [nextCandidate];
      localStorage.setItem('shown_candidates', JSON.stringify([...shownIds, nextCandidate.id]));
      localStorage.setItem('last_candidate_shown', Date.now().toString());
    }
  }

  const handleSelectCandidate = (candidate) => {
    setSelectedCandidate(candidate);
    go('match');
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  };

  return (
    <Panel id={id}>
      <PanelHeader>Подбор</PanelHeader>

      {/* Бесплатно — 3 кандидата */}
      {!hasPaid && (
        <>
          <Group>
            <Div style={{ paddingTop: 8, paddingBottom: 8 }}>
              <Text weight="1" style={{ fontSize: 22 }}>
                Мы подобрали для вас {profilesWithMatch.length} кандидата
              </Text>
              <Text style={{ color: 'var(--vkui--color_text_secondary)', marginTop: 8 }}>
                Изучите их профили внимательно. Это люди, с которыми у вас есть общие ценности.
              </Text>
              <Text style={{ color: 'var(--vkui--color_text_secondary)', marginTop: 8, fontSize: 13 }}>
                💎 После подписки вы будете получать 1 нового кандидата каждую неделю.
              </Text>
            </Div>
          </Group>

          <Group>
            <Div>
              {profilesWithMatch.map((profile) => (
                <div
                  key={profile.id}
                  onClick={() => handleSelectCandidate(profile)}
                  style={{
                    background: 'var(--vkui--color_background_content)',
                    borderRadius: 12,
                    marginBottom: 12,
                    padding: 16,
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                  }}
                >
                  <Text weight="1" style={{ fontSize: 18 }}>
                    {profile.name}, {profile.age}
                  </Text>
                  <Text style={{ color: 'var(--vkui--color_text_secondary)', marginTop: 4 }}>
                    📍 {profile.city}
                  </Text>

                  <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    <div style={{ flex: 1, background: 'var(--vkui--color_background_secondary_alpha)', padding: 8, borderRadius: 8, textAlign: 'center' }}>
                      <Text weight="1" style={{ color: 'var(--vkui--color_text_positive)', fontSize: 18 }}>2</Text>
                      <Text style={{ fontSize: 11, color: 'var(--vkui--color_text_positive)' }}>совпало</Text>
                    </div>
                    <div style={{ flex: 1, background: 'var(--vkui--color_background_secondary_alpha)', padding: 8, borderRadius: 8, textAlign: 'center' }}>
                      <Text weight="1" style={{ color: 'var(--vkui--color_text_warning)', fontSize: 18 }}>7</Text>
                      <Text style={{ fontSize: 11, color: 'var(--vkui--color_text_warning)' }}>обсудить</Text>
                    </div>
                    <div style={{ flex: 1, background: 'var(--vkui--color_background_secondary_alpha)', padding: 8, borderRadius: 8, textAlign: 'center' }}>
                      <Text weight="1" style={{ color: 'var(--vkui--color_text_negative)', fontSize: 18 }}>0</Text>
                      <Text style={{ fontSize: 11, color: 'var(--vkui--color_text_negative)' }}>внимание</Text>
                    </div>
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <Text style={{ color: 'var(--vkui--color_text_link)', textAlign: 'center', fontWeight: 500 }}>
                      Посмотреть совместимость →
                    </Text>
                  </div>
                </div>
              ))}
            </Div>
          </Group>
        </>
      )}

      {/* С подпиской, но ждать 7 дней */}
      {hasPaid && !canShowNew && (
        <Group>
          <Div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <Text weight="1" style={{ fontSize: 20, marginBottom: 12 }}>
              ⏳ Следующий кандидат
            </Text>
            <Text style={{ color: 'var(--vkui--color_text_secondary)', marginBottom: 24 }}>
              Новый кандидат будет доступен {nextCandidateDate ? formatDate(nextCandidateDate) : 'через 7 дней'}.
            </Text>
            <Text style={{ color: 'var(--vkui--color_text_subhead)', fontSize: 14 }}>
              Мы показываем 1 нового кандидата в неделю, чтобы вы могли внимательно изучить каждого.
            </Text>
          </Div>
        </Group>
      )}

      {/* Все кандидаты показаны */}
      {hasPaid && canShowNew && profilesWithMatch.length === 0 && (
        <Group>
          <Div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <Text weight="1" style={{ fontSize: 20, marginBottom: 12 }}>
              🎉 Все кандидаты показаны
            </Text>
            <Text style={{ color: 'var(--vkui--color_text_secondary)' }}>
              Новые кандидаты появятся в ближайшее время. Мы сообщим вам.
            </Text>
          </Div>
        </Group>
      )}
    </Panel>
  );
};