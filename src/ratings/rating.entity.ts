// src/ratings/rating.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('ratings')
export class Rating {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int', width: 1 })
  score: number; // 1–5 stars

  @Column({ type: 'text', nullable: true })
  comment: string;

  @ManyToOne(() => User, user => user.ratingsReceived)
  ratedUser: User; // The person receiving the rating

  @ManyToOne(() => User, user => user.ratingsGiven)
  ratedBy: User; // The person giving the rating

  @CreateDateColumn()
  createdAt: Date;
}
