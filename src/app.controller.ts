import { Body, Controller, Get, Post, Render } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateVideoGameDTO } from './videogame.dto';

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
  @Render('newGameForm')
  newGame(@Body() newGameDTO: CreateVideoGameDTO){
    const errors: string[] = [];
    if (!newGameDTO.name) {
      errors.push('Name is required');
    }else if(newGameDTO.name.trim() === ''){
      errors.push('Name icannot be empty');
    }

    return{
      errors,
      game: newGameDTO
    }
  }
}
