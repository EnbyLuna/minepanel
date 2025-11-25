import { Test, TestingModule } from '@nestjs/testing';
import { ServerManagementController } from './server-management.controller';
import { ServerManagementService } from './server-management.service';
import { DockerComposeService } from 'src/docker-compose/docker-compose.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';

describe('ServerManagementController', () => {
  let controller: ServerManagementController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ServerManagementController],
      providers: [
        { provide: DockerComposeService, useValue: { getAllServerConfigs: jest.fn(), getServerConfig: jest.fn(), createServer: jest.fn() } },
        { provide: ServerManagementService, useValue: { getAllServersStatus: jest.fn(), deleteServer: jest.fn(), startServer: jest.fn(), stopServer: jest.fn() } },
        { provide: JwtAuthGuard, useValue: { canActivate: () => true } },
      ],
    }).compile();

    controller = module.get<ServerManagementController>(ServerManagementController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
