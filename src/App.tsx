import { useState, useEffect } from 'react';
import type { Character, HouseStats, DateRange } from './types/Character';
import { characterService } from './services/api';
import HouseFilter from './components/HouseFilter';
import DateRangeFilter from './components/DateRangeFilter';
import StudentChart from './components/StudentChart';
import { isWithinInterval, parseISO } from 'date-fns';
import './App.css';

function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedHouses, setSelectedHouses] = useState<string[]>(['Gryffindor', 'Slytherin', 'Hufflepuff', 'Ravenclaw']);
  const [dateRange, setDateRange] = useState<DateRange>({ startDate: '', endDate: '' });

  useEffect(() => {
    const loadCharacters = async () => {
      try {
        setLoading(true);
        const data = await characterService.getStudents();
        setCharacters(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Произошла ошибка при загрузке данных');
      } finally {
        setLoading(false);
      }
    };

    loadCharacters();
  }, []);

  const getFilteredCharacters = (): Character[] => {
    return characters.filter(character => {
      // Фильтр по факультету
      if (!selectedHouses.includes(character.house)) {
        return false;
      }

      // Фильтр по дате рождения
      if (dateRange.startDate || dateRange.endDate) {
        if (!character.dateOfBirth) {
          return false;
        }

        try {
          const charDate = parseISO(character.dateOfBirth.split('-').reverse().join('-'));
          
          if (dateRange.startDate && dateRange.endDate) {
            return isWithinInterval(charDate, {
              start: parseISO(dateRange.startDate),
              end: parseISO(dateRange.endDate)
            });
          } else if (dateRange.startDate) {
            return charDate >= parseISO(dateRange.startDate);
          } else if (dateRange.endDate) {
            return charDate <= parseISO(dateRange.endDate);
          }
        } catch {
          return false;
        }
      }

      return true;
    });
  };

  const getHouseStats = (): HouseStats[] => {
    const filteredCharacters = getFilteredCharacters();
    const houseCount: { [key: string]: number } = {};

    filteredCharacters.forEach(character => {
      if (character.house) {
        houseCount[character.house] = (houseCount[character.house] || 0) + 1;
      }
    });

    return Object.entries(houseCount).map(([house, count]) => ({
      house,
      count
    }));
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <h2>Загрузка данных Хогвартса...</h2>
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">
          <h2>Ошибка</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📊 Статистика студентов Хогвартса</h1>
        <p>Анализ распределения студентов по факультетам</p>
      </header>

      <div className="app-content">
        <aside className="filters-sidebar">
          <HouseFilter
            selectedHouses={selectedHouses}
            onHouseChange={setSelectedHouses}
          />
          <DateRangeFilter
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
          />
        </aside>

        <main className="chart-section">
          <StudentChart data={getHouseStats()} />
        </main>
      </div>
    </div>
  );
}

export default App;