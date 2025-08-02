import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import RecipeDetail from './pages/RecipeDetail';
import { useTheme } from './context/ThemeContext';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={theme}>
      <header>
        <h1>🍽 Recipe Finder</h1>
        <button onClick={toggleTheme}>
          Switch to {theme === 'light' ? ' Dark' : 'Light'}
        </button>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
      </Routes>
    </div>
  );
}

export default App;
