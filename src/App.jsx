const yourName = 'Ismail';
const currentYear = 2026;
const favoriteColor = 'red';

function App() {
  return (
    <div style={{ backgroundColor: 'lightblue', padding: '90px' }}>
      <h1>Hello, React!</h1>
      <h2>My name is {yourName}</h2>
      <p>I'm learning React in {currentYear}.</p>
      <p>My favorite color is {favoriteColor}.</p>

      <h3>Things I'm excited to build:</h3>
      <ul>
        <li>app</li>
        <li>tool</li>
        <li>game</li>
      </ul>
    </div>
  );
}

export default App;