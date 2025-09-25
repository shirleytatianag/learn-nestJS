import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import {AuthService} from "../services/auth.service";
import {User} from "../../users/entities/user.entity";

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  const mockAuthService = {
    generateToken: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('login', () => {
    it('should return user and access_token', () => {
      // Arrange
      const mockUser = {password: "123456", email: 'test@test.com'} as unknown as User;
      const mockReq = { user: mockUser } as any; // simulamos @Req()
      const mockToken = 'jwt.token.here';

      jest.spyOn(authService, 'generateToken').mockReturnValue(mockToken);

      // Act
      const result = controller.login(mockReq);

      // Assert
      expect(result).toEqual({
        user: mockUser,
        access_token: mockToken,
      });
      expect(authService.generateToken).toHaveBeenCalledWith(mockUser);
    });
  });
});
