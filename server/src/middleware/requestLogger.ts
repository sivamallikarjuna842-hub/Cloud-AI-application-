import { Request, Response, NextFunction } from 'express';

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();

  // Log when response is sent
  res.on('finish', () => {
    const duration = Date.now() - start;
    const statusColor = getStatusColor(res.statusCode);

    console.log(
      `[${new Date().toISOString()}] ${statusColor}${req.method} ${req.path}${res.statusCode >= 400 ? ' ❌' : ' ✅'} - ${duration}ms`
    );
  });

  next();
}

function getStatusColor(status: number): string {
  if (status >= 500) return '🔴 '; // Server errors
  if (status >= 400) return '🟠 '; // Client errors
  if (status >= 300) return '🟡 '; // Redirects
  if (status >= 200) return '🟢 '; // Success
  return '🔵 '; // Info
}
