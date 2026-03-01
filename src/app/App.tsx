import React from 'react';
import { AppProviders } from '@app/providers/AppProviders';

/**
 * Root app component. Renders the provider tree; navigation and screens live inside.
 */
export default function App() {
  return <AppProviders />;
}
