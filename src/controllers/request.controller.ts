import { Controller, Post, Body, Get, Patch } from '@nestjs/common';
import { RequestService } from '../service/request.service';
import { CreateRequestDto } from '../request/dto/create-request.dto';

@Controller('requests')
export class RequestController {
    constructor(private readonly requestService: RequestService) { }

    @Post()
    async create(@Body() createRequestDto: CreateRequestDto) {
        
        const result = await this.requestService.create(createRequestDto);
        return result;
    }

    @Get()
    async findAll() {
        const result = await this.requestService.findAll();
        return result;
    }

    @Get('user/:userId')
    async findByUser(@Body('userId') userId: number) {
        const result = await this.requestService.findByUser(userId);
        return result;
    }

    @Patch(':id/status')
    async updateStatus(@Body('id') id: number, @Body('status') status: string) {
        const result = await this.requestService.updateStatus(id, status);
        return result;
    }

}