import { ServerConnection } from '@jupyterlab/services';

export async function savePython(
  path: string,
  content: string
): Promise<any> {

  const settings = ServerConnection.makeSettings();

  const response = await ServerConnection.makeRequest(
    settings.baseUrl + 'api/save-python',
    {
      method: 'POST',
      body: JSON.stringify({
        path,
        content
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