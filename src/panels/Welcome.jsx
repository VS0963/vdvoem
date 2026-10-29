import { Panel, PanelHeader, Group, Div, Button, Text } from '@vkontakte/vkui';

export const Welcome = ({ id, go }) => {
  return (
    <Panel id={id}>
      <PanelHeader>Вдвоём</PanelHeader>

      <Group>
        <Div>
          <Text weight="1" style={{ fontSize: 24, textAlign: 'center' }}>
            Вдвоём
          </Text>
          <Text style={{ textAlign: 'center', marginTop: 8 }}>
            Искусство быть вместе
          </Text>
        </Div>
      </Group>

      <Group>
        <Div>
          <Text>Здравствуйте.</Text>
        </Div>
        <Div>
          <Text>
            Меня зовут Вадим Свиридов. Я психолог с 30-летним опытом.
            Это пространство для тех, кто ищет не просто партнёра,
            а спутника жизни.
          </Text>
        </Div>
        <Div>
          <Text>
            Всё начинается с самопознания. 
            Есть путь: от знакомства с собой - до построения семьи.
            Пройдите тест (20–30 минут), ответьте честно - и алгоритм подберёт людей, с которыми у вас действительно есть общие ценности.
          </Text>
        </Div>
        <Div>
          <Text>
            Ваши ответы строго конфиденциальны. Готовы начать?
          </Text>
        </Div>

        <Div>
          <Button
            size="l"
            stretched
            mode="primary"
            onClick={() => go('consent')}
          >
            Начать знакомство с собой
          </Button>
        </Div>
      </Group>
    </Panel>
  );
};