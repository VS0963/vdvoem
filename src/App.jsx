// src/App.jsx
import { useEffect, useState } from 'react';
import bridge from '@vkontakte/vk-bridge';
import { View, SplitLayout, SplitCol } from '@vkontakte/vkui';
import { useActiveVkuiLocation, useRouteNavigator } from '@vkontakte/vk-mini-apps-router';

import { Welcome, Consent, Test, Result, Selection, Match, Home, Persik, Application } from './panels';
import { DEFAULT_VIEW_PANELS } from './routes';

export const App = () => {
  const { panel: routePanel } = useActiveVkuiLocation();
  const routeNavigator = useRouteNavigator();
  const [fetchedUser, setFetchedUser] = useState(null);
  const [answers, setAnswers] = useState({});
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  // Фолбэк: пока роутер не подобрал панель (null / undefined / пустая строка) — показываем Welcome.
  const activePanel = routePanel || DEFAULT_VIEW_PANELS.WELCOME;

  // Отладка: видно, что реально возвращает роутер. Убрать после починки.
  console.log('[App] routePanel =', routePanel, '→ activePanel =', activePanel);

  useEffect(() => {
    bridge.send('VKWebAppGetUserInfo')
      .then((user) => setFetchedUser(user))
      .catch(console.error);
  }, []);

  const go = (panel) => routeNavigator.push(`/${panel}`);

  return (
    <SplitLayout>
      <SplitCol>
        <View activePanel={activePanel} nav="default_view">
          <Welcome id="welcome" nav="welcome" go={go} />
          <Consent id="consent" nav="consent" go={go} />
          <Test id="test" nav="test" go={go} setAnswers={setAnswers} />
          <Result id="result" nav="result" go={go} answers={answers} setAnswers={setAnswers} />
          <Selection
            id="selection"
            nav="selection"
            go={go}
            answers={answers}
            setAnswers={setAnswers}
            setSelectedCandidate={setSelectedCandidate}
            user={fetchedUser}
          />
          <Match
            id="match"
            nav="match"
            go={go}
            candidate={selectedCandidate}
          />
          <Home id="home" nav="home" fetchedUser={fetchedUser} go={go} />
          <Persik id="persik" nav="persik" go={go} />
          <Application id="application" nav="application" go={go} user={fetchedUser} />
        </View>
      </SplitCol>
    </SplitLayout>
  );
};
