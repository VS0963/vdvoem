import { useState } from 'react';
import {
  Panel,
  PanelHeader,
  PanelHeaderBack,
  Group,
  Div,
  Text,
  Button,
  Checkbox,
  Spacing,
  Link,
} from '@vkontakte/vkui';
import { openDocument } from '../utils/vkBridge';

export const Consent = ({ id, go }) => {
  const [offer, setOffer] = useState(false);
  const [pd, setPd] = useState(false);
  const [special, setSpecial] = useState(false);
  const [informed, setInformed] = useState(false);

  const allChecked = offer && pd && special && informed;

  const handleContinue = () => {
    if (allChecked) {
      // Сохраняем факт согласия — по желанию отправим в ВК
      localStorage.setItem('consents_given_at', new Date().toISOString());
      go('test');
    }
  };

  return (
    <Panel id={id}>
      <PanelHeader before={<PanelHeaderBack onClick={() => go('welcome')} />}>
        Перед началом
      </PanelHeader>

      <Group>
        <Div>
          <Text weight="1" style={{ fontSize: 18, marginBottom: 8 }}>
            Пожалуйста, ознакомьтесь с документами
          </Text>
          <Text style={{ color: '#666' }}>
            Это обязательное условие. Без вашего согласия мы не можем начать работу,
            потому что тест затрагивает личные темы (эмоции, отношения, здоровье).
          </Text>
        </Div>
      </Group>

      <Group>
        <Div>
          <Text weight="2" style={{ marginBottom: 4 }}>
            1. Публичная оферта
          </Text>
          <Link
            onClick={() => openDocument('offer')}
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
          <Text weight="2" style={{ marginBottom: 4 }}>
            2. Согласие на обработку персональных данных
          </Text>
          <Link
            onClick={() => openDocument('pd')}
            style={{ fontSize: 14, cursor: 'pointer' }}
          >
            Открыть текст согласия
          </Link>
          <Spacing size={8} />
          <Checkbox checked={pd} onChange={(e) => setPd(e.target.checked)}>
            Я даю согласие на обработку моих персональных данных
          </Checkbox>
        </Div>

        <Div>
          <Text weight="2" style={{ marginBottom: 4 }}>
            3. Согласие на обработку специальных категорий ПД
          </Text>
          <Link
            onClick={() => openDocument('special')}
            style={{ fontSize: 14, cursor: 'pointer' }}
          >
            Открыть текст согласия
          </Link>
          <Spacing size={8} />
          <Checkbox checked={special} onChange={(e) => setSpecial(e.target.checked)}>
            Я даю согласие на обработку сведений о здоровье, эмоциональном состоянии,
            личных отношениях
          </Checkbox>
        </Div>

        <Div>
          <Text weight="2" style={{ marginBottom: 4 }}>
            4. Информированное согласие
          </Text>
          <Link
            onClick={() => openDocument('informed')}
            style={{ fontSize: 14, cursor: 'pointer' }}
          >
            Открыть текст
          </Link>
          <Spacing size={8} />
          <Checkbox
            checked={informed}
            onChange={(e) => setInformed(e.target.checked)}
          >
            Я ознакомлен(а) с характером и границами работы, правами и обязанностями
          </Checkbox>
        </Div>
      </Group>

      <Group>
        <Div>
          <Button
            size="l"
            stretched
            mode="primary"
            disabled={!allChecked}
            onClick={handleContinue}
          >
            Продолжить
          </Button>
          {!allChecked && (
            <>
              <Spacing size={8} />
              <Text style={{ color: '#888', fontSize: 13, textAlign: 'center' }}>
                Подтвердите все четыре согласия, чтобы продолжить
              </Text>
            </>
          )}
        </Div>
      </Group>
    </Panel>
  );
};