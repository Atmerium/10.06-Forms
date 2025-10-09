import { Body, Controller, Get, HttpStatus, Post, Render, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateVideoGameDTO } from './videogame.dto';
import { VideoGame } from './model';
import type { Response, response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getGames() {
    return { games: this.appService.getGames() };
  }

  @Get('newGame')
  @Render('newGameForm')
  newGameForm(){
    return{
      errors: [],
      game:{
        name:'',
        price:'',
        rating:'',
      }
    }
  }

  @Post('newGame')
  newGame(@Body() newGameDTO: CreateVideoGameDTO, @Res() response: Response){
    const errors: string[] = [];
    if (!newGameDTO.name) {
      errors.push('Name is required');
    }else if(newGameDTO.name.trim() === ''){
      errors.push('Name cannot be empty');
    }

    const price = parseFloat(newGameDTO.price);
    if (isNaN(price)) {
      errors.push('Price must be a number');
    }else if (price<0) {
      errors.push('Price must not be negative');
    }

    const rating = parseInt(newGameDTO.rating);
    if (isNaN(rating)) {
      errors.push('Rating must be an integer');
    }else if (rating<=0|| rating> 5) {
      errors.push('Rating must be between 1-5');
    }
    console.log(price);

    if (errors.length ===0) {
      const game: VideoGame={
        name: newGameDTO.name,
        price,
        rating,
      }
      this.appService.addGame(game);
      response.redirect('/');
    } else{
      response.status(HttpStatus.BAD_REQUEST).render('newGameForm', {
        errors,
        game: newGameDTO,
      });
      
    }

    
  }
}
