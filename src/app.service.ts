import { Injectable } from '@nestjs/common';
import { VideoGame } from './model';

@Injectable()
export class AppService {
  
  private games: VideoGame[] = [
    {
        "name": "The Legend of Zelda: Tears of the Kingdom",
        "price": 69.99,
        "rating": 5,
        "id": 1
    },
    {
        "name": "Elden Ring",
        "price": 59.99,
        "rating": 5,
        "id": 2
    },
    {
        "name": "Hogwarts Legacy",
        "price": 59.99,
        "rating": 4,
        "id": 3
    },
    {
        "name": "Cyberpunk 2077",
        "price": 49.99,
        "rating": 4,
        "id": 4
    },
    {
        "name": "Red Dead Redemption 2",
        "price": 39.99,
        "rating": 5,
        "id": 5
    },
    {
        "name": "God of War Ragnarök",
        "price": 69.99,
        "rating": 5,
        "id": 6
    },
    {
        "name": "Baldur's Gate 3",
        "price": 59.99,
        "rating": 5,
        "id": 7
    },
    {
        "name": "Minecraft",
        "price": 29.99,
        "rating": 4,
        "id": 8
    },
    {
        "name": "Halo Infinite",
        "price": 59.99,
        "rating": 3,
        "id": 9
    },
    {
        "name": "Stardew Valley",
        "price": 14.99,
        "rating": 4,
        "id": 10
    }
]

private nextId = 11;
  getGames() {
    return this.games;
  }

  getGameById(id: number): VideoGame | undefined{
    return this.games.find(vg => vg.id === id);
  }
  addGame(game: VideoGame) {
    game.id = this.nextId;
    this.nextId++;
    this.games.push(game);
  }
}
