import { ApiProperty } from '@nestjs/swagger';
import { PaginationMetaDto } from './pagination-meta.dto';

export class PaginationResponseDto<T> {
    @ApiProperty({ isArray: true })
    data: T[];

    @ApiProperty({ type: () => PaginationMetaDto })
    meta: PaginationMetaDto;

    constructor(data: T[], total: number, page: number, limit: number, totalPages: number) {
        this.data = data;
        this.meta = new PaginationMetaDto(total, page, limit, totalPages);
    }
}