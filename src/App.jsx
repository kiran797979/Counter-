
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '100px' }}>
      <h1>Counter App</h1>
      <div style={{ fontSize: '2rem', margin: '20px 0' }}>Count: {count}</div>
      <div>
        <button onClick={() => setCount(count + 1)} style={{ marginRight: '10px' }}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
      </div>
    </div>
  );
}

export default App;
