export async function getOrders(
  Page: number,
  limit: number,
  startDate: string,
  endDate: string,
  siteKey: string
) {
  const baseUrl = 'https://skyscale-be.onrender.com/api/landerMain';
  const endpoint = `get-all-orders-${siteKey}`;

  const params = new URLSearchParams();
  params.append('page', String(Page));
  params.append('limit', String(limit));
  if (startDate) params.append('startDate', startDate);
  if (endDate) params.append('endDate', endDate);

  const url = `${baseUrl}/${endpoint}?${params.toString()}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch orders');
  }
  return response.json();
}


