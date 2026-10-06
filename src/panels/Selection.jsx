// src/panels/Selection.jsx

import React from 'react';
import { Panel, PanelHeader, Group, Div, Text } from '@vkontakte/vkui';
import { CANDIDATES } from '../data/candidates';

export const Selection = ({ id, go, answers, setSelectedCandidate }) => {
  // Получаем номер недели (для демонстрации — 1-я неделя)
  const weekNumber = 1;

  // Фильтруем кандидатов по совместимости (упрощенно)
  const profilesWithMatch = CANDIDATES.map((profile) => {
    // Здесь должна быть ваша логика подсчета совместимости
    // Для примера — считаем, что у всех 2 совпадения
    return {
      ...profile,
      matches: 2,
      discussions: 7,
      warnings: 0
    };
  });

  // Функция перехода на экран совместимости
  const handleSelectCandidate = (candidate) => {
    setSelectedCandidate(candidate); // Сохраняем в App.jsx
    go('match'); // Переходим на экран Match
  };

  return (
    <Panel id={id}>
      <PanelHeader>Подбор</PanelHeader>

      {/* Заголовок с количеством кандидатов */}
      <Group>
        <Div style={{ paddingTop: 8, paddingBottom: 8 }}>
          <Text weight="1" style={{ fontSize: 22 }}>
            {weekNumber === 1
              ? 'На этой неделе: 1 кандидат'
              : `На этой неделе: ${profilesWithMatch.length} кандидата`}
          </Text>
          <Text style={{ color: '#818C99', marginTop: 8 }}>
            {weekNumber === 1
              ? 'Мы подобрали для вас одного человека. Изучите его профиль внимательно.'
              : 'Мы подобрали для вас несколько человек. Изучите их профили.'}
          </Text>
          {weekNumber === 1 && (
            <Text style={{ color: '#818C99', marginTop: 8, fontSize: 13 }}>
              💡 Со следующей недели будем показывать больше кандидатов.
            </Text>
          )}
        </Div>
      </Group>

      {/* Список кандидатов */}
      <Group>
        <Div>
          {profilesWithMatch.map((profile) => (
            <div
              key={profile.id}
              onClick={() => handleSelectCandidate(profile)}
              style={{
                background: '#fff',
                borderRadius: 12,
                marginBottom: 12,
                padding: 16,
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
              }}
            >
              {/* Имя и возраст */}
              <Text weight="1" style={{ fontSize: 18 }}>
                {profile.name}, {profile.age}
              </Text>

              {/* Город */}
              <Text style={{ color: '#818C99', marginTop: 4 }}>
                📍 {profile.city}
              </Text>

              {/* Блоки совместимости */}
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <div
                  style={{
                    flex: 1,
                    background: '#E8F5E9',
                    padding: 8,
                    borderRadius: 8,
                    textAlign: 'center'
                  }}
                >
                  <Text weight="1" style={{ color: '#2E7D32', fontSize: 18 }}>
                    {profile.matches}
                  </Text>
                  <Text style={{ fontSize: 11, color: '#2E7D32' }}>совпало</Text>
                </div>
                <div
                  style={{
                    flex: 1,
                    background: '#FFF8E1',
                    padding: 8,
                    borderRadius: 8,
                    textAlign: 'center'
                  }}
                >
                  <Text weight="1" style={{ color: '#F57C00', fontSize: 18 }}>
                    {profile.discussions}
                  </Text>
                  <Text style={{ fontSize: 11, color: '#F57C00' }}>обсудить</Text>
                </div>
                <div
                  style={{
                    flex: 1,
                    background: '#FFEBEE',
                    padding: 8,
                    borderRadius: 8,
                    textAlign: 'center'
                  }}
                >
                  <Text weight="1" style={{ color: '#C62828', fontSize: 18 }}>
                    {profile.warnings}
                  </Text>
                  <Text style={{ fontSize: 11, color: '#C62828' }}>внимание</Text>
                </div>
              </div>

              {/* Кнопка-подсказка */}
              <div style={{ marginTop: 12 }}>
                <Text
                  style={{
                    color: '#2688EB',
                    textAlign: 'center',
                    fontWeight: 500
                  }}
                >
                  Посмотреть совместимость →
                </Text>
              </div>
            </div>
          ))}
        </Div>
      </Group>
    </Panel>
  );
};