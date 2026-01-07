
import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreateRequestDto {
  @IsString()
  @IsNotEmpty()
  senderName: string;
  
  @IsString()
  @IsNotEmpty()
  receiverName: string;

  @IsNumber()
  @IsNotEmpty()
  senderId: number;

  @IsNumber()
  @IsNotEmpty()
  receiverId: number;

  @IsString()
  @IsNotEmpty()
  parcelDetails: string;
}
