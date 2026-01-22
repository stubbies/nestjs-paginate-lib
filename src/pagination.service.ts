import { Injectable } from '@nestjs/common';
import { ObjectLiteral, SelectQueryBuilder } from 'typeorm';
import { PaginationQueryDto, PaginationResponseDto } from './dtos';

@Injectable()
export class PaginationService {
    async paginate<T extends ObjectLiteral>(
        queryBuilder: SelectQueryBuilder<T>,
        paginationQueryDto: PaginationQueryDto,
    ): Promise<PaginationResponseDto<T>> {
        const { page = 1, limit = 10 } = paginationQueryDto;

        const skip = (page - 1) * limit;

        const [data, total] = await queryBuilder.skip(skip).take(limit).getManyAndCount();

        const totalPages = Math.ceil(total / limit);

        return new PaginationResponseDto(data, total, page, limit, totalPages);
    }
}