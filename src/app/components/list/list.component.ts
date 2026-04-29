// src/app/components/list/list.component.ts
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="grid">
      @for (p of pokemons(); track p.name) {
        <!-- Usamos [routerLink] para navegar sin recargar la página -->
        <div class="card" [routerLink]="['/info', p.name]">
          <img [src]="'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/' + getID(p.url) + '.png'" [alt]="p.name">
          <h3>{{ p.name | titlecase }}</h3>
        </div>
      }
    </div>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 1rem; padding: 20px; }
    .card { border: 1px solid #ddd; border-radius: 8px; text-align: center; cursor: pointer; transition: transform 0.2s; }
    .card:hover { transform: scale(1.05); background: #f0f0f0; }
  `
})
export class ListComponent implements OnInit {
  pokemons = signal<any[]>([]);

  constructor(private pokemonService: PokemonService) {}

  async ngOnInit() {
    const list = await this.pokemonService.getList(300);
    this.pokemons.set(list);
  }

  getID(url: string) {
    return url.split('/').filter(Boolean).pop();
  }
}
