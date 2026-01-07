import { Rating } from 'src/ratings/rating.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 100, nullable: true })
    name?: string;

    @Column({ type: 'varchar', unique: true, length: 100 })
    email: string;

    @Column({ type: 'varchar', length: 100 })
    password: string;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @Column({ default: false })
    isVerified: boolean;

    @Column({ nullable: true })
    verificationToken: string;

    @OneToMany(() => Rating, rating => rating.ratedUser)
    ratingsReceived: Rating[];

    @OneToMany(() => Rating, rating => rating.ratedBy)
    ratingsGiven: Rating[];
    sentRequests: any;
    receivedRequests: any;

}