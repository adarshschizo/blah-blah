export const ENV = {
  CONTRACT_ADDRESS: import.meta.env.VITE_CONTRACT_ADDRESS || '',
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  NETWORK_ID: Number(import.meta.env.VITE_NETWORK_ID) || 1,
  APP_NAME: 'ChainTrack',
};