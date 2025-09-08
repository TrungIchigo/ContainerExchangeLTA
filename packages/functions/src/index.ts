import { createServerClient } from '@icontainer/db';
import { createApiResponse, ERROR_MESSAGES } from '@icontainer/config';
import type { ApiResponse } from '@icontainer/shared-types';

/**
 * CORS headers for Edge Functions
 */
export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
};

/**
 * Creates a standardized response for Edge Functions
 * @description Helper function to create consistent responses with CORS headers
 * @param data - Response data
 * @param status - HTTP status code
 * @param headers - Additional headers
 * @returns Response object with CORS headers
 */
export function createFunctionResponse<T = any>(
  data: ApiResponse<T>,
  status: number = 200,
  headers: Record<string, string> = {}
): Response {
  return new Response(
    JSON.stringify(data),
    {
      status,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders,
        ...headers,
      },
    }
  );
}

/**
 * Handles CORS preflight requests
 * @description Returns appropriate response for OPTIONS requests
 * @returns Response with CORS headers
 */
export function handleCors(): Response {
  return new Response('ok', {
    status: 200,
    headers: corsHeaders,
  });
}

/**
 * Validates request method
 * @description Checks if the request method is allowed
 * @param request - Request object
 * @param allowedMethods - Array of allowed HTTP methods
 * @returns True if method is allowed, false otherwise
 */
export function validateMethod(
  request: Request,
  allowedMethods: string[]
): boolean {
  return allowedMethods.includes(request.method);
}

/**
 * Extracts and validates JWT token from request
 * @description Gets the authorization token from request headers
 * @param request - Request object
 * @returns JWT token string or null if not found
 */
export function extractToken(request: Request): string | null {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
}

/**
 * Validates user authentication
 * @description Verifies JWT token and returns user information
 * @param request - Request object
 * @returns User object or null if authentication fails
 */
export async function validateAuth(request: Request) {
  const token = extractToken(request);
  if (!token) {
    return null;
  }

  try {
    const supabase = createServerClient();
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      return null;
    }
    
    return user;
  } catch (error) {
    console.error('Auth validation error:', error);
    return null;
  }
}

/**
 * Parses JSON request body safely
 * @description Safely parses JSON from request body with error handling
 * @param request - Request object
 * @returns Parsed JSON object or null if parsing fails
 */
export async function parseRequestBody<T = any>(request: Request): Promise<T | null> {
  try {
    const body = await request.json();
    return body as T;
  } catch (error) {
    console.error('JSON parsing error:', error);
    return null;
  }
}

/**
 * Error handler for Edge Functions
 * @description Standardized error handling for Edge Functions
 * @param error - Error object
 * @param context - Additional context for debugging
 * @returns Error response
 */
export function handleFunctionError(
  error: any,
  context: string = 'Function execution'
): Response {
  console.error(`${context} error:`, error);
  
  const errorMessage = error?.message || ERROR_MESSAGES.INTERNAL_ERROR;
  const statusCode = error?.status || 500;
  
  return createFunctionResponse(
    createApiResponse({
      success: false,
      error: errorMessage,
    }),
    statusCode
  );
}

/**
 * Rate limiting utility
 * @description Simple in-memory rate limiting (for development)
 * @param key - Unique identifier for rate limiting
 * @param limit - Maximum requests allowed
 * @param windowMs - Time window in milliseconds
 * @returns True if request is allowed, false if rate limited
 */
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

export function checkRateLimit(
  key: string,
  limit: number = 100,
  windowMs: number = 60000
): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(key);
  
  if (!record || now > record.resetTime) {
    rateLimitStore.set(key, {
      count: 1,
      resetTime: now + windowMs,
    });
    return true;
  }
  
  if (record.count >= limit) {
    return false;
  }
  
  record.count++;
  return true;
}

/**
 * Validates request content type
 * @description Checks if request has the expected content type
 * @param request - Request object
 * @param expectedType - Expected content type
 * @returns True if content type matches, false otherwise
 */
export function validateContentType(
  request: Request,
  expectedType: string = 'application/json'
): boolean {
  const contentType = request.headers.get('content-type');
  return contentType?.includes(expectedType) || false;
}

/**
 * Logs function execution
 * @description Structured logging for Edge Functions
 * @param functionName - Name of the function
 * @param method - HTTP method
 * @param userId - User ID (if authenticated)
 * @param duration - Execution duration in ms
 * @param success - Whether the function executed successfully
 */
export function logFunctionExecution({
  functionName,
  method,
  userId,
  duration,
  success,
}: {
  functionName: string;
  method: string;
  userId?: string;
  duration: number;
  success: boolean;
}) {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    function: functionName,
    method,
    userId: userId || 'anonymous',
    duration,
    success,
  }));
}

/**
 * Function wrapper with common middleware
 * @description Wraps Edge Functions with common functionality
 * @param handler - Function handler
 * @param options - Configuration options
 * @returns Wrapped function
 */
export function withMiddleware(
  handler: (request: Request, context: any) => Promise<Response>,
  options: {
    requireAuth?: boolean;
    allowedMethods?: string[];
    rateLimit?: { limit: number; windowMs: number };
  } = {}
) {
  return async (request: Request, context: any = {}): Promise<Response> => {
    const startTime = Date.now();
    const functionName = context.functionName || 'unknown';
    
    try {
      // Handle CORS preflight
      if (request.method === 'OPTIONS') {
        return handleCors();
      }
      
      // Validate method
      if (options.allowedMethods && !validateMethod(request, options.allowedMethods)) {
        return createFunctionResponse(
          createApiResponse({
            success: false,
            error: 'Method not allowed',
          }),
          405
        );
      }
      
      // Rate limiting
      if (options.rateLimit) {
        const clientIP = request.headers.get('x-forwarded-for') || 'unknown';
        const rateLimitKey = `${functionName}:${clientIP}`;
        
        if (!checkRateLimit(rateLimitKey, options.rateLimit.limit, options.rateLimit.windowMs)) {
          return createFunctionResponse(
            createApiResponse({
              success: false,
              error: ERROR_MESSAGES.RATE_LIMIT_EXCEEDED,
            }),
            429
          );
        }
      }
      
      // Authentication
      if (options.requireAuth) {
        const user = await validateAuth(request);
        if (!user) {
          return createFunctionResponse(
            createApiResponse({
              success: false,
              error: ERROR_MESSAGES.UNAUTHORIZED,
            }),
            401
          );
        }
        context.user = user;
      }
      
      // Execute handler
      const response = await handler(request, context);
      
      // Log execution
      logFunctionExecution({
        functionName,
        method: request.method,
        userId: context.user?.id,
        duration: Date.now() - startTime,
        success: true,
      });
      
      return response;
      
    } catch (error) {
      // Log error
      logFunctionExecution({
        functionName,
        method: request.method,
        userId: context.user?.id,
        duration: Date.now() - startTime,
        success: false,
      });
      
      return handleFunctionError(error, `${functionName} execution`);
    }
  };
}