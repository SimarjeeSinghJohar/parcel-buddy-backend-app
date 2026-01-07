
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Request } from '../request/request.entity';
import { CreateRequestDto } from '../request/dto/create-request.dto';
import { User } from '../users/user.entity';

@Injectable()
export class RequestService {
    constructor(
        @InjectRepository(Request)
        private requestRepository: Repository<Request>,
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) { }

    async create(createRequestDto: CreateRequestDto): Promise<Request> {
        const { senderId, receiverId, parcelDetails } = createRequestDto;

        const sender = await this.userRepository.findOneBy({ id: senderId });
        const receiver = await this.userRepository.findOneBy({ id: receiverId });

        if (!sender || !receiver) {
            throw new Error('Sender or Receiver not found');
        }

        const newRequest = this.requestRepository.create({
            sender,
            receiver,
            parcelDetails,
            status: 'pending',
        });

        return await this.requestRepository.save(newRequest);
    }

    async findAll(): Promise<Request[]> {
        const result = await this.requestRepository.find({ relations: ['sender', 'receiver'] });
        return result;
    }

    async findByUser(userId: number): Promise<Request[]> {
        return this.requestRepository.find({
            where: [
                { sender: { id: userId } },
                { receiver: { id: userId } },
            ],
            relations: ['sender', 'receiver'],
        });
    }

    async updateStatus(id: number, status: string): Promise<Request> {
        const request = await this.requestRepository.findOneBy({ id });
        if (!request) {
            throw new Error('Request not found');
        }
        request.status = status;
        return this.requestRepository.save(request);
    }
}
