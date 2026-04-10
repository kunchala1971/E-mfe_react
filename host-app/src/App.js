import React, { Suspense } from "react";

const RemoteHeader = React.lazy(() => import("remoteApp/Header"));

export default function App() {
  return (
    <div>
      <h1>Host App</h1>
      <Suspense fallback="Loading...">
        <RemoteHeader />
      </Suspense>
    </div>
  );
}
