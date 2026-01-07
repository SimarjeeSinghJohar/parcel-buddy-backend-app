import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { UserService } from '../service/user.service';
import { UserDto } from '../users/dto/user.dto';
import { sendVerificationEmail } from '../helper/emailer';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Post('register')
    async registerUser(@Body() body: { email: string; password: string }) {
        const user = await this.userService.createUser(body.email, body.password);
        await sendVerificationEmail(user);
        return { message: 'User registered successfully', userId: user.id };

    }

    @Get('verify')
    async verifyEmail(@Query('token') token: string) {
        const isVerified = await this.userService.verifyEmail(token);
        return isVerified
            ? { message: 'Email verified successfully' }
            : { message: 'Invalid or expired token' };
    }


    @Post('login')
    async loginUser(@Body() body: { email: string; password: string }) {
        const user = await this.userService.validateUser(body.email, body.password);
        if (user) {
            return { message: 'Login successful', userId: user.id };
        } else {
            return { message: 'Invalid email or password' };
        }
    }
}