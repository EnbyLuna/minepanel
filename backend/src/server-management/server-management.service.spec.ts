import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { ServerManagementService } from './server-management.service';
import { Settings } from 'src/users/entities/settings.entity';
import { DiscordService } from 'src/discord/discord.service';
import { DockerComposeService } from 'src/docker-compose/docker-compose.service';

describe('ServerManagementService', () => {
  let service: ServerManagementService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ServerManagementService,
        {
          provide: ConfigService,
          useValue: {
            get: (key: string) => {
              if (key === 'serversDir') return 'servers';
              return null;
            },
          },
        },
        {
          provide: getRepositoryToken(Settings),
          useValue: {},
        },
        {
          provide: DiscordService,
          useValue: {
            sendServerNotification: jest.fn(),
          },
        },
        {
          provide: DockerComposeService,
          useValue: {
            getAllServerIds: jest.fn().mockResolvedValue([]),
          },
        },
      ],
    }).compile();

    service = module.get<ServerManagementService>(ServerManagementService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
