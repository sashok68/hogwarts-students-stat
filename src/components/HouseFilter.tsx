import React from 'react';

interface HouseFilterProps {
  selectedHouses: string[];
  onHouseChange: (houses: string[]) => void;
}

const HOUSES = ['Gryffindor', 'Slytherin', 'Hufflepuff', 'Ravenclaw'];

const HouseFilter: React.FC<HouseFilterProps> = ({ selectedHouses, onHouseChange }) => {
  const handleHouseToggle = (house: string) => {
    if (selectedHouses.includes(house)) {
      onHouseChange(selectedHouses.filter(h => h !== house));
    } else {
      onHouseChange([...selectedHouses, house]);
    }
  };

  const handleSelectAll = () => {
    if (selectedHouses.length === HOUSES.length) {
      onHouseChange([]);
    } else {
      onHouseChange([...HOUSES]);
    }
  };

  return (
    <div className="house-filter">
      <h3>Фильтр по факультетам</h3>
      <div className="filter-controls">
        <button 
          onClick={handleSelectAll}
          className="select-all-btn"
        >
          {selectedHouses.length === HOUSES.length ? 'Снять все' : 'Выбрать все'}
        </button>
      </div>
      <div className="house-checkboxes">
        {HOUSES.map(house => (
          <label key={house} className={`house-checkbox ${house.toLowerCase()}`}>
            <input
              type="checkbox"
              checked={selectedHouses.includes(house)}
              onChange={() => handleHouseToggle(house)}
            />
            <span className="checkmark"></span>
            {house}
          </label>
        ))}
      </div>
    </div>
  );
};

export default HouseFilter;
