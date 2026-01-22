import { ApiProperty } from '@nestjs/swagger';

export class PaginationMetaDto {
    @ApiProperty({
        description: 'The total number of items available.',
        example: 100,
    })
    total: number;

    @ApiProperty({
        description: 'The current page number.',
        example: 1,
    })
    page: number;

    @ApiProperty({
        description: 'The number of items per page.',
        example: 10,
    })
    limit: number;

    @ApiProperty({
        description: 'The total number of pages available.',
        example: 10,
    })
    totalPages: number;

    constructor(total: number, page: number, limit: number, totalPages: number) {
        this.total = total;
        this.page = page;
        this.limit = limit;
        this.totalPages = totalPages;
    }
}