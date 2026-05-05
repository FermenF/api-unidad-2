type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const format = (level: LogLevel, message: unknown, meta?: unknown): string => {
  const timestamp = new Date().toISOString();
  const base = `[${timestamp}] [${level.toUpperCase()}] ${String(message)}`;
  return meta ? `${base} ${JSON.stringify(meta)}` : base;
};

export const logger = {
  debug: (message: unknown, meta?: unknown): void => {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(format('debug', message, meta));
    }
  },
  info: (message: unknown, meta?: unknown): void => {
    console.log(format('info', message, meta));
  },
  warn: (message: unknown, meta?: unknown): void => {
    console.warn(format('warn', message, meta));
  },
  error: (message: unknown, meta?: unknown): void => {
    console.error(format('error', message, meta));
  },
};
