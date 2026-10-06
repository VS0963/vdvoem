import { Button, Div } from '@vkontakte/vkui';

export const SignupButton = ({ go, onGo, label = 'Записаться на сессию' }) => {
  const handleClick = () => {
    if (onGo) {
      onGo();
    } else if (go) {
      go('application');
    } else {
      console.warn('SignupButton: не передан ни go, ни onGo');
    }
  };

  return (
    <Div>
      <Button size="l" stretched mode="primary" onClick={handleClick}>
        {label}
      </Button>
    </Div>
  );
};