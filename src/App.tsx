import { Counter, CounterBy, CounterEffect, CounterHook, CounterReducerComponent } from './bases/index'

function App() {
  return (
    <>
      <h1>React</h1>
      <hr /> 
      <Counter initialValue={15} />
      <hr />
      <CounterBy initialValue={15}/>
      <hr />
      <CounterEffect initialValue={5}/>
      <hr />  
      <CounterHook initialValue={5}/>
      <hr />
      <CounterReducerComponent />
    </>
  );
}

export default App;
