export default function Loading() {
  return (
    <main className="container" aria-busy="true">
      <div className="loading-state" role="status">
        <span className="loading-indicator" aria-hidden="true" />
        <p>Loading ShipYard...</p>
      </div>
    </main>
  );
}
