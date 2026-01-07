
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class Request {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.sentRequests)
  sender: User;

  @ManyToOne(() => User, user => user.receivedRequests)
  receiver: User;

  @Column()
  parcelDetails: string;

  @Column()
  status: string; // e.g., 'pending', 'accepted', 'declined'
}
