import { ServerConnection } from '@jupyterlab/services';

export async function stopPython(): Promise<any> {

  const settings = ServerConnection.makeSettings();

  const response = await ServerConnection.makeRequest(
    settings.baseUrl + 'api/stop-python',
    {
      method: 'POST'
    },
    settings
  );

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}