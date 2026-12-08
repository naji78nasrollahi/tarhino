export type ServiceStatus = "ok" | "degraded" | "down";

export interface HealthCheckResponse {
  status: ServiceStatus;
  service: string;
  version: string;
  timestamp: string;
  uptimeSeconds: number;
  database: {
    status: "connected" | "disconnected" | "unconfigured";
  };
}

export interface ApiSuccessResponse<T> {
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  timestamp: string;
  path: string;
}

export function createHealthResponse(
  params: Omit<HealthCheckResponse, "timestamp">,
): HealthCheckResponse {
  return {
    ...params,
    timestamp: new Date().toISOString(),
  };
}
