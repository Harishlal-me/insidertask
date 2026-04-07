import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const streamMessageFromBot = async (query, onToken, onError, onComplete, signal) => {
  try {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
      signal
    });

    if (!response.ok) throw new Error('Network response was not ok');

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n');
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const dataStr = line.replace('data: ', '').trim();
          if (dataStr === '[DONE]') {
            onComplete && onComplete();
            return;
          }
          if (dataStr) {
            try {
              const data = JSON.parse(dataStr);
              if (data.error) {
                onError && onError(data.error);
                return;
              } else if (data.token !== undefined) {
                onToken && onToken(data.token);
              }
            } catch(e) {
              // Ignore parse errors from incomplete chunks
            }
          }
        }
      }
    }
    onComplete && onComplete();
  } catch (error) {
    if (error.name === 'AbortError') {
      return; // gracefully handle abort
    }
    onError && onError(error.message);
  }
};
