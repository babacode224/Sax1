export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold glow-gold">Page Not Found</h1>
        <p className="text-lg text-foreground/80">
          The page you are looking for does not exist.
        </p>
      </div>
    </div>
  );
}
