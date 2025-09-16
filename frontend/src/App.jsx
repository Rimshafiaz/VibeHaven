import { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...');
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    checkApiConnection();
  }, []);

  const checkApiConnection = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`);
      const data = await response.json();
      setApiStatus(data.status);
      setIsConnected(true);
    } catch (error) {
      setApiStatus('Disconnected');
      setIsConnected(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
            VibeHaven
          </h1>
          
          <div className="text-center mb-6">
            <p className="text-gray-600 mb-4">
              Your mood tracking companion
            </p>
            
            <div className="flex items-center justify-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-sm text-gray-600">
                API Status: {apiStatus}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <button 
              onClick={checkApiConnection}
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-200"
            >
              Test Connection
            </button>
            
            <div className="text-center">
              <p className="text-sm text-gray-500">
                Ready to start building your mood tracking journey!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
