// src/ratings/ratings.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from '../ratings/rating.entity';
import { User } from '../users/user.entity';
import { CreateRatingDto } from '../ratings/dto/rating.dto';

@Injectable()
export class RatingsService {
  constructor(
    @InjectRepository(Rating)
    private ratingRepo: Repository<Rating>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(raterId: number, dto: CreateRatingDto) {
    const ratedUser = await this.userRepo.findOne({ where: { id: dto.ratedUserId }});
    const ratedBy = await this.userRepo.findOne({ where: { id: raterId }});

    if (!ratedUser || !ratedBy) throw new Error('User not found');

    const rating = this.ratingRepo.create({
      ratedUser,
      ratedBy,
      score: dto.score,
      comment: dto.comment,
    });

    return await this.ratingRepo.save(rating);
  }

  async getAverageRating(userId: number) {
    const ratings = await this.ratingRepo.find({ where: { ratedUser: { id: userId } }});
    if (!ratings.length) return 0;
    return ratings.reduce((a, b) => a + b.score, 0) / ratings.length;
  }

  async getUserRatings(userId: number) {
    return await this.ratingRepo.find({
      where: { ratedUser: { id: userId } },
      relations: ['ratedBy'],
    });
  }
}
