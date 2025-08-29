import axios from 'axios';
import type { Character } from '../types/Character';

const API_BASE_URL = 'https://hp-api.onrender.com/api';

export const characterService = {
  async getAllCharacters(): Promise<Character[]> {
    try {
      const response = await axios.get<Character[]>(`${API_BASE_URL}/characters`);
      return response.data;
    } catch (error) {
      console.error('Ошибка при загрузке персонажей:', error);
      throw new Error('Не удалось загрузить данные персонажей');
    }
  },

  async getStudents(): Promise<Character[]> {
    const characters = await this.getAllCharacters();
    return characters.filter(character => character.hogwartsStudent);
  },

  async getCharactersByHouse(house: string): Promise<Character[]> {
    const characters = await this.getAllCharacters();
    return characters.filter(character => 
      character.house && character.house.toLowerCase() === house.toLowerCase()
    );
  }
};
