// Build 2.0 - force update

import { useState, useEffect } from 'react';
import bridge from '@vkontakte/vk-bridge';
import { View, SplitLayout, SplitCol } from '@vkontakte/vkui';
import { useActiveVkuiLocation, useRouteNavigator } from '@vkontakte/vk-mini-apps-router';

import { Welcome, Consent, Test, Result, Selection, Match, Home, Persik, Application } from './panels';
import { DEFAULT_VIEW_PANELS } from './routes';

export const App = () => {
  const { panel: activePanel = DEFAULT_VIEW_PANELS.WELCOME } = useActiveVkuiLocation();
  const routerNavigator = useRouteNavigator();
  const [fetchedUser, setUser] = useState(null);
  const [answers, setAnswers] = useState({});
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const user = await bridge.send('VKWebAppGetUserInfo');
      setUser(user);
    }
    fetchData();
  }, []);

  const go = (panel) => routerNavigator.push(`/${panel}`);

  return (
    <SplitLayout>
      <SplitCol>
        <View activePanel={activePanel} nav="default_view">
          <Welcome id="welcome" nav="welcome" go={go} />
          <Consent id="consent" nav="consent" go={go} />
          <Test id="test" nav="test" go={go} setAnswers={setAnswers} />
          <Result id="result" nav="result" go={go} answers={answers} />
          <Selection 
            id="selection" 
            nav="selection" 
            go={go} 
            answers={answers} 
            setSelectedCandidate={setSelectedCandidate}
          />
          <Match 
            id="match" 
            nav="match" 
            go={go} 
            candidate={selectedCandidate}
          />
          <Home id="home" nav="home" fetchedUser={fetchedUser} go={go} />
          <Persik id="persik" nav="persik" go={go} />
          <Application id="application" nav="application" go={go} />
        </View>
      </SplitCol>
    </SplitLayout>
  );
};
