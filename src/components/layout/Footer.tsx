export default function Footer() {
  return (
    <footer className="border-border bg-background border-t py-8">
      <div className="text-muted container-padding container mx-auto text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Project A. All rights reserved.</p>
      </div>
    </footer>
  );
}
