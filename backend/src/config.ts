export default () => ({
  jwtSecret: process.env.JWT_SECRET,
  clientUsername: process.env.CLIENT_USERNAME,
  clientPassword: process.env.CLIENT_PASSWORD,
  frontendUrl: process.env.FRONTEND_URL,
  defaultLanguage: process.env.DEFAULT_LANGUAGE ?? 'en',
  hostLanIP: process.env.HOST_LAN_IP,
  serversDir: '/app/servers',
  baseDir: process.env.BASE_DIR || '/app',
  sharedServerLabelKey: process.env.SHARED_SERVER_LABEL_KEY,
  sharedServerLabelValue: process.env.SHARED_SERVER_LABEL_VALUE,
  sharedServerIdEnvKey: process.env.SHARED_SERVER_ID_ENV_KEY || 'ID_MANAGER',
  sharedServerIdLabelKey: process.env.SHARED_SERVER_ID_LABEL_KEY || 'com.minepanel.server-id',
  sharedAllowUnlabeled: process.env.SHARED_ALLOW_UNLABELED === 'true',
  sharedMirrorHostPort: process.env.SHARED_MIRROR_HOST_PORT === 'true',
  database: {
    path: '/app/data/minepanel.db',
  },
});
