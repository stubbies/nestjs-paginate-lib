import { Test, TestingModule } from '@nestjs/testing';
import { SelectQueryBuilder } from 'typeorm';
import { PaginationQueryDto } from './dtos';
import { PaginationService } from './pagination.service';

type MockType<T> = {
  [P in keyof T]?: jest.Mock<any>;
};

describe('PaginationService', () => {
  let service: PaginationService;

  const queryBuilderMock: MockType<SelectQueryBuilder<any>> = {
    skip: jest.fn().mockReturnThis(),
    take: jest.fn().mockReturnThis(),
    getManyAndCount: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PaginationService],
    }).compile();

    service = module.get<PaginationService>(PaginationService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('paginate', () => {
    it('should correctly calculate skip and take for a given page and limit', async () => {
      const paginationQuery: PaginationQueryDto = { page: 3, limit: 15 };
      const totalItems = 100;
      const expectedData = [{ id: 1 }];

      queryBuilderMock.getManyAndCount.mockResolvedValue([expectedData, totalItems]);

      const result = await service.paginate(queryBuilderMock as unknown as SelectQueryBuilder<any>, paginationQuery);

      const expectedSkip = (3 - 1) * 15;
      expect(queryBuilderMock.skip).toHaveBeenCalledWith(expectedSkip);
      expect(queryBuilderMock.take).toHaveBeenCalledWith(15);

      expect(result.meta.total).toBe(totalItems);
      expect(result.meta.page).toBe(3);
      expect(result.meta.limit).toBe(15);
      expect(result.meta.totalPages).toBe(Math.ceil(totalItems / 15));
      expect(result.data).toBe(expectedData);
    });

    it('should handle the first page correctly', async () => {
      const paginationQuery: PaginationQueryDto = { page: 1, limit: 10 };

      queryBuilderMock.getManyAndCount.mockResolvedValue([[], 50]);

      await service.paginate(queryBuilderMock as unknown as SelectQueryBuilder<any>, paginationQuery);

      expect(queryBuilderMock.skip).toHaveBeenCalledWith(0);
      expect(queryBuilderMock.take).toHaveBeenCalledWith(10);
    });

    it('should correctly calculate totalPages when total is not an exact multiple of limit', async () => {
      const paginationQuery: PaginationQueryDto = { page: 1, limit: 10 };
      const totalItems = 99;

      queryBuilderMock.getManyAndCount.mockResolvedValue([[], totalItems]);

      const result = await service.paginate(queryBuilderMock as unknown as SelectQueryBuilder<any>, paginationQuery);

      expect(result.meta.totalPages).toBe(10);
    });

    it('should return 0 totalPages when there are no items', async () => {
      const paginationQuery: PaginationQueryDto = { page: 1, limit: 10 };
      const totalItems = 0;

      queryBuilderMock.getManyAndCount.mockResolvedValue([[], totalItems]);

      const result = await service.paginate(queryBuilderMock as unknown as SelectQueryBuilder<any>, paginationQuery);

      expect(result.meta.total).toBe(0);
      expect(result.meta.totalPages).toBe(0);
      expect(result.data).toEqual([]);
    });
  });
});
