// src/utils/api.ts

import type { DashboardQueryParams, DashboardResponse } from '../types/dashboard';

/**
 * API client configuration
 * Uses environment variable for base URL, falls back to devtunnels URL
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://t85j3qv5-3020.uks1.devtunnels.ms';

/**
 * API endpoint path
 */
const API_ENDPOINT = '/users/dashboard/signups';

/**
 * Converts 'custom' range to a valid API range value
 * The API only accepts 'day', 'week', or 'month'
 * For custom ranges, we use 'month' as a fallback since the API
 * will use the from/to dates we provide anyway
 */
function getValidApiRange(range: string): 'day' | 'week' | 'month' {
  if (range === 'custom') {
    return 'month'; // Fallback for custom ranges
  }
  return range as 'day' | 'week' | 'month';
}

/**
 * Builds query string from parameters
 */
function buildQueryString(params: DashboardQueryParams): string {
  const searchParams = new URLSearchParams();
  
  // Convert 'custom' to a valid API range (API doesn't accept 'custom')
  const apiRange = getValidApiRange(params.range);
  searchParams.set('range', apiRange);
  
  if (params.from) {
    searchParams.set('from', params.from);
  }
  
  if (params.to) {
    searchParams.set('to', params.to);
  }
  
  searchParams.set('page', params.page.toString());
  searchParams.set('limit', params.limit.toString());
  
  return searchParams.toString();
}

/**
 * Fetches dashboard data from the API
 */
export async function fetchDashboardData(
  params: DashboardQueryParams
): Promise<DashboardResponse> {
  const queryString = buildQueryString(params);
  const url = `${API_BASE_URL}${API_ENDPOINT}?${queryString}`;
  
  let response: Response;
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    // Network error (CORS, connection refused, etc.)
    throw new Error(
      `Network error: Unable to reach the API at ${url}. Please check if the backend server is running and the API_BASE_URL is configured correctly.`
    );
  }
  
  // Check content type before parsing
  const contentType = response.headers.get('content-type');
  if (!contentType || !contentType.includes('application/json')) {
    // Likely got HTML instead of JSON (404 page, error page, etc.)
    await response.text(); // Consume the response body
    throw new Error(
      `Invalid response: Expected JSON but received ${contentType}. The API endpoint may not exist or is misconfigured. URL: ${url}`
    );
  }
  
  if (!response.ok) {
    let errorText = '';
    try {
      const errorData = await response.json();
      errorText = errorData.message 
        ? (Array.isArray(errorData.message) ? errorData.message.join(', ') : errorData.message)
        : JSON.stringify(errorData);
    } catch {
      errorText = await response.text();
    }
    throw new Error(
      `API Error ${response.status}: ${response.statusText}. ${errorText}`
    );
  }
  
  let data: DashboardResponse;
  try {
    data = await response.json();
  } catch (error) {
    throw new Error(
      `Failed to parse JSON response from ${url}. The server may be returning invalid data.`
    );
  }
  
  return data;
}

