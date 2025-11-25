import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { DockerComposeService } from './docker-compose.service';

describe('DockerComposeService', () => {
  let service: DockerComposeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DockerComposeService,
        {
          provide: ConfigService,
          useValue: {
            get: (key: string) => {
              if (key === 'serversDir') return 'servers';
              if (key === 'baseDir') return 'base';
              if (key === 'sharedServerLabelKey') return undefined;
              if (key === 'sharedServerLabelValue') return undefined;
              return null;
            },
          },
        },
      ],
    }).compile();

    service = module.get<DockerComposeService>(DockerComposeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
