// src/app/components/info/info.component.ts
import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-info',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (pokemon(); as p) {
      <div class="detail-container">
        <button routerLink="/">⬅ Volver</button>
        <h1>{{ p.name | titlecase }} (#{{ p.id }})</h1>
        <img [src]="p.sprites.other['official-artwork'].front_default" [alt]="p.name">
        <div class="stats">
          <p>Altura: {{ p.height / 10 }} m</p>
          <p>Peso: {{ p.weight / 10 }} kg</p>
        </div>
      </div>
    } @else {
      <p>Cargando datos del Pokémon...</p>
    }
  `,
  styles: `.detail-container { text-align: center; padding: 50px; } img { width: 250px; }`
})
export class InfoComponent implements OnInit {
  pokemon = signal<any>(null);

  constructor(
    private route: ActivatedRoute,
    private pokemonService: PokemonService
  ) {}

  async ngOnInit() {
    // Obtenemos el id o nombre desde la URL (info/:id)
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.pokemon.set(await this.pokemonService.getById(id));
    }
  }
}
