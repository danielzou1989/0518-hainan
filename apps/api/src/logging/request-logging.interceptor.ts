import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

import { OperationLogService } from '../database/operation-log.service';

@Injectable()
export class RequestLoggingInterceptor implements NestInterceptor {
  constructor(private readonly operationLogService: OperationLogService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() !== 'http') {
      return next.handle();
    }

    const startedAt = Date.now();
    const http = context.switchToHttp();
    const request = http.getRequest<{
      id?: string;
      method: string;
      originalUrl?: string;
      url: string;
      ip?: string;
      headers: Record<string, string | string[] | undefined>;
      user?: { id?: string; type?: string };
    }>();
    const response = http.getResponse<{ statusCode: number }>();

    const persist = (errorMessage?: string) =>
      this.operationLogService.record({
        requestId: request.id ?? 'unknown',
        method: request.method,
        path: request.originalUrl ?? request.url,
        statusCode: response.statusCode ?? (errorMessage ? 500 : 200),
        durationMs: Date.now() - startedAt,
        actorId: request.user?.id ?? null,
        actorType: request.user?.type ?? null,
        ipAddress: request.ip ?? null,
        userAgent: Array.isArray(request.headers['user-agent'])
          ? request.headers['user-agent'][0] ?? null
          : request.headers['user-agent'] ?? null,
        errorMessage: errorMessage ?? null,
      });

    return next.handle().pipe(
      tap({
        next: () => {
          void persist();
        },
        error: (error: Error) => {
          void persist(error.message);
        },
      }),
    );
  }
}
