import { Injectable } from '@nestjs/common';
import { VideoGame } from './model';

@Injectable()
export class AppService {
  
  private games: VideoGame[] = [
  {
    "name": "The Legend of Zelda: Tears of the Kingdom",
    "price": 69.99,
    "rating": 5
  },
  {
    "name": "Elden Ring",
    "price": 59.99,
    "rating": 5
  },
  {
    "name": "Hogwarts Legacy",
    "price": 59.99,
    "rating": 4
  },
  {
    "name": "Cyberpunk 2077",
    "price": 49.99,
    "rating": 4
  },
  {
    "name": "Red Dead Redemption 2",
    "price": 39.99,
    "rating": 5
  },
  {
    "name": "God of War Ragnarök",
    "price": 69.99,
    "rating": 5
  },
  {
    "name": "Baldur's Gate 3",
    "price": 59.99,
    "rating": 5
  },
  {
    "name": "Minecraft",
    "price": 29.99,
    "rating": 4
  },
  {
    "name": "Halo Infinite",
    "price": 59.99,
    "rating": 3
  },
  {
    "name": "Stardew Valley",
    "price": 14.99,
    "rating": 4
  }
]
  getGames() {
    return this.games;
  }
  addGame(game: VideoGame) {
    this.games.push(game);
  }
}
