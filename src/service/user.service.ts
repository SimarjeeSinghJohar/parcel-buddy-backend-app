import {Injectable} from '@nestjs/common'
import { Repository } from 'typeorm'
import { User } from '../users/user.entity'
import { InjectRepository } from '@nestjs/typeorm'
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';


@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    async createUser(email: string, password: string): Promise<User> {
        const hashedPassword = await bcrypt.hash(password, 10);
        const verificationToken = randomBytes(32).toString('hex');

        const newUser = this.userRepository.create({
            email,
            password: hashedPassword,
            verificationToken,
        });
        const user = await this.userRepository.save(newUser);
        return user;
    }
    
    async verifyEmail(token: string): Promise<boolean> {
        const user = await this.userRepository.findOne({ where: { verificationToken: token } });
        if (!user) {
            return false;
        }
        user.isVerified = true;
        user.verificationToken = 'null';
        await this.userRepository.save(user);
        return true;
    }

    async validateUser(email: string, password: string): Promise<User | null> {
        if (!email || typeof password !== 'string' || password.trim() === '') {
            return null;
        }
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user || typeof user.password !== 'string' || user.password.trim() === '') {
            return null;
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            return user;
        }
        return null;
    }
}