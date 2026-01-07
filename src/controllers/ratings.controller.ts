// src/ratings/ratings.controller.ts
import { Controller, Post, Body, Param, Get } from '@nestjs/common';
import { RatingsService } from '../service/ratings.service';
import { CreateRatingDto } from '../ratings/dto/rating.dto';

@Controller('ratings')
export class RatingsController {
  constructor(private readonly ratingsService: RatingsService) {}

  @Post(':raterId')
  async create(
    @Param('raterId') raterId: number,
    @Body() dto: CreateRatingDto,
  ) {
    return this.ratingsService.create(raterId, dto);
  }

  @Get('average/:userId')
  async getAverage(@Param('userId') userId: number) {
    const average = await this.ratingsService.getAverageRating(userId);
    return { userId, average };
  }

  @Get('user/:userId')
  async getUserRatings(@Param('userId') userId: number) {
    return this.ratingsService.getUserRatings(userId);
  }
}
