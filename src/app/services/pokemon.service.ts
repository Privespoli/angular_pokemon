import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private baseUrl = 'https://pokeapi.co/api/v2';

  async getList(limit: number = 300) {
    const res = await axios.get(`${this.baseUrl}/pokemon?limit=${limit}`);
    return res.data.results; // Retorna { name, url }
  }

  async getById(id: string) {
    const res = await axios.get(`${this.baseUrl}/pokemon/${id}`);
    return res.data;
  }
}
