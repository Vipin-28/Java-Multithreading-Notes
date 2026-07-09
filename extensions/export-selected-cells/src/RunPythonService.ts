import { ServerConnection } from '@jupyterlab/services';

export async function runPython(path: string): Promise<any> {

  const settings = ServerConnection.makeSettings();

  const response = await ServerConnection.makeRequest(
    settings.baseUrl + 'api/run-python',
    {
      method: 'POST',
      body: JSON.stringify({
        path: path
      }),
      headers: {
        'Content-Type': 'application/json'
      }
    },
    settings
  );

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}
