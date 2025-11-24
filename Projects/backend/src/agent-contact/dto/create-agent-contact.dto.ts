import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';

export enum ListingType {
  PROPERTY = 'property',
  PROJECT = 'project',
  LAND = 'land',
}

export class CreateAgentContactDto {
  @IsEnum(ListingType)
  @IsNotEmpty()
  listingType: ListingType;

  @IsString()
  @IsNotEmpty()
  listingId: string;

  @IsString()
  @IsOptional()
  message?: string;
}

