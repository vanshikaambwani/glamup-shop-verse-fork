import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { initializeStorage } from './integrations/supabase/storage';


// Ensure storage is initialized before the app mounts. If initialization isn't critical to UI,
// you can remove the await and call initializeStorage() without blocking render.
async function bootstrap() {
try {
await initializeStorage();
} catch (err) {
// Consider reporting to telemetry instead of only logging.
console.error('Supabase storage initialization failed:', err);
} finally {
createRoot(document.getElementById('root')!).render(
<React.StrictMode>
<App />
</React.StrictMode>
);
}
}


bootstrap();