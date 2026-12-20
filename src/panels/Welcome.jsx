import React from 'react';
import { Panel, PanelHeader, Group, Div, Text, Button } from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';

const Welcome = ({ id }) => {
  const routeNavigator = useRouteNavigator();
  const go = (panel) => routeNavigator.push(`/${panel}`);

  return (
    <Panel id={id}>
      <PanelHeader>Вдвоём — искусство быть вместе</PanelHeader>
      <Group>
        <Div style={{ textAlign: 'center', padding: '32px 16px' }}>
          <Text size="large" weight="1">Здравствуй.</Text>
          <Text size="large" weight="2" style={{ marginBottom: 8 }}>
            Меня зовут Вадим Свиридов — я психолог с тридцатилетним опытом и сертифицированный коуч ICF.
          </Text>
          <Text size="compact">
            Мы создали это приложение, чтобы было проще понять себя и найти того, с кем по-настоящему легко. 
            Хочешь пройти небольшой тест и посмотреть, кто тебе подходит?
          </Text>
          <Div style={{ marginTop: 24 }}>
            <Button size="l" stretched mode="primary" onClick={() => go('consent')}>
              Пройти тест
            </Button>
          </Div>
        </Div>
      </Group>
    </Panel>
  );
};

export { Welcome };

