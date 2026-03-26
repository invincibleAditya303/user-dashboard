
import { Switch, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import UserCard from './components/userCard';

const App = () => {
  return (
    <Switch>
      <Route exact path='/' component={Dashboard} />
      <Route exact path='/user/:id' component={UserCard} />
    </Switch>
  )
}

export default App;
