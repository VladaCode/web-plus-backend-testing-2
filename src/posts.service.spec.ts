import { PostsService } from './posts.service';

describe('PostsService', () => {
  let postsService: PostsService;

  beforeEach(() => {
    postsService = new PostsService();
    // Добавляем тестовые посты
    postsService.create({ text: 'Post 1' });
    postsService.create({ text: 'Post 2' });
    postsService.create({ text: 'Post 3' });
    postsService.create({ text: 'Post 4' });
  });

  describe('findMany', () => {
    it('should return all posts if called without options', () => {
      // Act
      const result = postsService.findMany({});
      
      // Assert
      expect(result).toHaveLength(4);
      expect(result[0].text).toBe('Post 1');
      expect(result[1].text).toBe('Post 2');
      expect(result[2].text).toBe('Post 3');
      expect(result[3].text).toBe('Post 4');
    });

    it('should skip specified number of posts', () => {
      // Act
      const result = postsService.findMany({ skip: 2 });
      
      // Assert
      expect(result).toHaveLength(2);
      expect(result[0].text).toBe('Post 3');
      expect(result[1].text).toBe('Post 4');
    });

    it('should limit number of posts', () => {
      // Act
      const result = postsService.findMany({ limit: 2 });
      
      // Assert
      expect(result).toHaveLength(2);
      expect(result[0].text).toBe('Post 1');
      expect(result[1].text).toBe('Post 2');
    });

    it('should skip and limit posts correctly', () => {
      // Act
      const result = postsService.findMany({ skip: 1, limit: 2 });
      
      // Assert
      expect(result).toHaveLength(2);
      expect(result[0].text).toBe('Post 2');
      expect(result[1].text).toBe('Post 3');
    });

    it('should return empty array when skip exceeds total posts', () => {
      // Act
      const result = postsService.findMany({ skip: 10 });
      
      // Assert
      expect(result).toHaveLength(0);
    });

    it('should return all remaining posts when limit exceeds available', () => {
      // Act
      const result = postsService.findMany({ skip: 2, limit: 10 });
      
      // Assert
      expect(result).toHaveLength(2);
      expect(result[0].text).toBe('Post 3');
      expect(result[1].text).toBe('Post 4');
    });
  });
});