import { Panel, PanelHeader, Group, Div, Text, Button } from '@vkontakte/vkui';
import { SignupButton } from '../components/SignupButton';
import bridge from '@vkontakte/vk-bridge';

// Выносим стили кнопок в константу (создаются один раз)
const buttonStyles = {
  primary: { fontSize: '18px', fontWeight: 'bold', height: '56px' },
  tertiary: { fontSize: '14px', fontWeight: '500', height: '48px' },
};

export const Result = ({ id, go, answers, setAnswers }) => {
  const handlePayment = async () => {
    try {
      const result = await bridge.send('VKWebAppShowOrderBox', {
        type: 'item',
        item: 'consultation_60min',
      });
      if (result.success) {
        alert('Оплата прошла успешно! Я свяжусь с вами для назначения времени.');
      }
    } catch (error) {
      console.error('Ошибка при оплате:', error);
      alert('Оплата не прошла или была отменена.');
    }
  };

  const getAnswer = (questionId) => {
    const answer = answers[questionId];
    return answer ? answer.answer : null;
  };

  const getScaleValue = (questionId) => {
    const answer = answers[questionId];
    return answer ? Number(answer.answer) : null;
  };

  // ===== АНАЛИЗ ПРОФИЛЯ =====
  const emo1 = getScaleValue('emo_1');
  const emo2 = getScaleValue('emo_2');
  const emo3 = getScaleValue('emo_3');
  const emo4 = getScaleValue('emo_4');
  const emo12 = getScaleValue('emo_12');

  let attachmentType = 'Надёжный';
  let attachmentDesc = 'Вы умеете строить близкие отношения, не теряя себя. Вы доверяете партнёру и не боитесь близости.';

  if (emo2 >= 7 || emo12 >= 7) {
    attachmentType = 'Тревожный';
    attachmentDesc = 'Вы ищете подтверждения любви и боитесь потерять партнёра. Важно выбирать партнёра, который умеет быть надёжным.';
  } else if (emo1 >= 7 || emo3 >= 7 || emo4 >= 7) {
    attachmentType = 'Избегающий';
    attachmentDesc = 'Вы цените автономию и не любите давление. Важно выбирать партнёра, который уважает ваше пространство.';
  }

  const goal1 = getAnswer('goal_1');
  const goal7 = getScaleValue('goal_7');

  let familyReadiness = 'Умеренная';
  let familyDesc = 'Вы понимаете, чего хотите, но, возможно, ещё не до конца готовы к переменам.';

  if (goal1 === 'Да, хочу' && goal7 >= 7) {
    familyReadiness = 'Высокая';
    familyDesc = 'Вы ориентированы на семью и детей. Вы готовы к долгосрочным отношениям с ясными целями.';
  } else if (goal1 === 'Нет, не хочу' || goal7 <= 3) {
    familyReadiness = 'Низкая';
    familyDesc = 'Семья и дети пока не в приоритете. Это нормально — важно найти партнёра с такими же взглядами.';
  }

  const value1 = getAnswer('value_1');
  const value2 = getAnswer('value_2');
  const value3 = getAnswer('value_3');

  let coreValues = 'ваши ценности';
  if (value1 === 'Тыл и безопасность') coreValues = 'надёжность и стабильность';
  else if (value1 === 'Партнёрство душ') coreValues = 'эмоциональная близость';
  else if (value1 === 'Команда для роста') coreValues = 'развитие и общие цели';
  else if (value1 === 'Удовольствие') coreValues = 'радость и удовольствие';
  else if (value1 === 'Продолжение рода') coreValues = 'семья и дети';
  else if (value1 === 'Совместный быт и уют') coreValues = 'уют и гармония';

  const comm1 = getAnswer('comm_1');
  const comm5 = getAnswer('comm_5');
  const comm12 = getAnswer('comm_12');

  const blindSpots = [];
  if (comm1 === 'Промолчу, но запомню' || comm1 === 'Обесценю в ответ') {
    blindSpots.push('Склонность копить обиды — важно говорить о недовольстве сразу.');
  }
  if (comm5 === 'Жду, пока партнёр сделает шаг') {
    blindSpots.push('Ожидание первого шага от партнёра — можно застрять в холодной войне.');
  }
  if (comm12 === 'Часто') {
    blindSpots.push('Привычка говорить «всё нормально», когда это не так.');
  }
  if (blindSpots.length === 0) {
    blindSpots.push('Особых слепых зон не выявлено — вы хорошо осознаёте свои паттерны.');
  }

  const life24 = getScaleValue('life_24');
  const value4 = getScaleValue('value_4');
  const value5 = getScaleValue('value_5');

  // Стили для цветных блоков (можно тоже вынести, но пока оставим для читаемости)
  const blockStyle = (color) => ({
    background: color,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    color: '#fff',
  });

  const blockTitle = {
    fontSize: 13,
    opacity: 0.85,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  };

  return (
    <Panel id={id}>
      <PanelHeader>Ваш профиль</PanelHeader>

      <Group>
        <Div style={{ textAlign: 'center', paddingTop: 8, paddingBottom: 8 }}>
          <Text weight="1" style={{ fontSize: 28 }}>Спасибо.</Text>
          <Text style={{ marginTop: 8, color: '#818C99' }}>
            Вы прошли путь из 145 вопросов. Вот что мы поняли о вас.
          </Text>
        </Div>
      </Group>

      <Group>
        <Div style={{ padding: '16px 0' }}>
          {/* 1. ЗЕЛЕНЫЙ: ОПОРА */}
          <div style={blockStyle('linear-gradient(135deg, #4BB34B 0%, #3A8A3A 100%)')}>
            <div style={blockTitle}>● ВАША ОПОРА (СИЛЬНАЯ СТОРОНА)</div>
            <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}>{attachmentType} тип</div>
            <div style={{ fontSize: 15, lineHeight: 1.5 }}>
              Вы умеете строить близкие отношения, не теряя себя. Доверие и способность выдерживать эмоциональную близость — это ваш главный ресурс. Вы не боитесь открываться партнёру.
            </div>
          </div>

          {/* 2. СИНИЙ: ФОКУС */}
          <div style={blockStyle('linear-gradient(135deg, #2688EB 0%, #1C6BB8 100%)')}>
            <div style={blockTitle}>● ВАШ ФОКУС СЕЙЧАС</div>
            <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}>{familyReadiness} готовность</div>
            <div style={{ fontSize: 15, lineHeight: 1.5 }}>
              Благодаря вашей надёжности, вы не торопитесь с семьёй. Сейчас для вас важнее создать прочный эмоциональный фундамент и проверить чувства временем. Это нормально — искать партнёра с такими же взглядами, чтобы не торопить события.
            </div>
          </div>

          {/* 3. ФИОЛЕТОВЫЙ: ЦЕННОСТИ */}
          <div style={blockStyle('linear-gradient(135deg, #9B51E0 0%, #7B3FB5 100%)')}>
            <div style={blockTitle}>● ВАШИ ГЛАВНЫЕ ЦЕННОСТИ</div>
            <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}>{coreValues}</div>
            <div style={{ fontSize: 15, lineHeight: 1.5 }}>
              {value2 && <>В отношениях вы цените: <b>{value2}</b>.<br /></>}
              {value3 && <>Вы не приемлете: <b>{value3}</b>.<br /><br /></>}
              Для вас важно, чтобы партнер разделял ваши взгляды. <b>Уровень дохода партнера для вас не имеет решающего значения</b> — на первом месте стоят человеческие качества и эмоциональный контакт.
            </div>
          </div>

          {/* 4. ЖЕЛТЫЙ: ЗОНА РОСТА */}
          <div style={blockStyle('linear-gradient(135deg, #FFC107 0%, #E5A800 100%)')}>
            <div style={blockTitle}>● ЗОНА РОСТА: ФИНАНСОВАЯ БЛИЗОСТЬ</div>
            <div style={{ fontSize: 15, lineHeight: 1.5 }}>
              В ваших ответах прослеживается сложная связка с темой денег. Возможно, вы боитесь потерять финансовую независимость, или, наоборот, ищете в партнере ощущение безопасности. Вскрыть этот паттерн и научиться договариваться о деньгах без конфликтов — важный шаг к взрослым отношениям.
            </div>
          </div>

          {/* 5. КРАСНЫЙ: КРАСНЫЕ ФЛАГИ */}
          <div style={blockStyle('linear-gradient(135deg, #E64646 0%, #B83636 100%)')}>
            <div style={blockTitle}>🚩 КРАСНЫЕ ФЛАГИ (ЗОНЫ РИСКА)</div>

            {/* Флаг 1: Дети */}
            {goal1 === 'Нет, не хочу' && (
              <div style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 12 }}>
                <b>🛑 Отказ от детей.</b><br />
                Ваш категорический отказ от детей - это серьезный риск. Большинство партнеров, желающих семью, столкнутся с непреодолимым конфликтом. Вам важно найти человека с такими же взглядами. Проработать этот страх с психологом.
              </div>
            )}

            {/* Флаг 2: Прошлое */}
            {getAnswer('past_6') === 'Да' && (
              <div style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 12 }}>
                <b>🛑 Груз прошлого.</b><br />
                Вопрос к вам: Завершены ли ваши прошлые отношения? Почему вы начали новые, не поставив точку в старых? Это может стать зоной риска, где новые отношения будут разрушены старыми обидами.
              </div>
            )}

            {/* Флаг 3: Готовность меняться */}
            {getAnswer('ready_3') === 'Нет, меняться не буду' && (
              <div style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 12 }}>
                <b>🛑 Неготовность к компромиссам.</b><br />
                Вы не готовы меняться ради партнера. Вот та самая зона, где ваши отношения могут сломаться в долгосрочной перспективе. Вторая половинка будет вынуждена подстраиваться под вас, накапливая обиды.
              </div>
            )}

            {/* Флаг 4: Деньги */}
            {value1 === 'Тыл и безопасность' && (
              <div style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 12 }}>
                <b>🛑 Скрытый конфликт сценариев.</b><br />
                Вы ищете в партнере финансовую безопасность, но при этом декларируете, что уровень дохода не важен. Этот внутренний конфликт может разрушить отношения, если ожидания не совпадут с реальностью.
              </div>
            )}

            {/* Если ни один флаг не сработал */}
            {goal1 !== 'Нет, не хочу' && getAnswer('past_6') !== 'Да' && getAnswer('ready_3') !== 'Нет, меняться не буду' && value1 !== 'Тыл и безопасность' && (
              <div style={{ fontSize: 15, lineHeight: 1.5 }}>
                <b>✅ Явных зон риска не обнаружено.</b><br />
                Ваш профиль указывает на готовность к здоровым отношениям. Вы осознаете свои потребности и готовы к диалогу. Но всегда есть нюансы, которые лучше обсудить с экспертом на консультации.
              </div>
            )}
          </div>
        </Div>
      </Group>

      {/* Блок с призывом записаться на консультацию */}
      <Group>
        <Div style={{ textAlign: 'center', padding: '16px' }}>
          <div style={{ fontSize: 14, color: '#E64646', fontWeight: 'bold', marginBottom: 16 }}>
            ⚠️ Найденные паттерны — это «мины замедленного действия». Они не заметны на первых свиданиях, но срабатывают в быту через 1–2 года.
          </div>
          <div style={{ fontSize: 13, color: 'var(--vkui--color_text_secondary)', marginBottom: 16 }}>
            87% пар, столкнувшихся с такими расхождениями, распадаются без квалифицированной помощи.
          </div>
          <SignupButton go={go} label="Записаться к эксперту" />
        </Div>
      </Group>

     {/* Кнопки навигации */}
      <Group>
        <Div style={{ padding: '0 16px 24px 16px' }}>
          {/* Главная кнопка продолжения */}
          <Button
            size="l"
            stretched
            mode="primary"
            onClick={() => go('selection')}
            style={buttonStyles.primary}
          >
            Смотреть кандидатов →
          </Button>

         <Button 
  size="l" 
  stretched 
  mode="tertiary" 
  onClick={() => {
    localStorage.clear(); // Очищаем старые ответы
    go('test'); // Переходим на экран теста (проверьте, как он называется в App.jsx)
  }}
>
  Пройти тест заново
</Button>
        </Div>
      </Group>
    </Panel>
  );
};
