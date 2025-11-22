import { MadeWithDyad } from "./made-with-dyad";

const Footer = () => {
  return (
    <footer className="border-t py-6 md:py-8 w-full bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 md:flex-row px-6">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Product Inc. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="#" className="text-sm text-muted-foreground hover:underline">
            Terms of Service
          </a>
          <a href="#" className="text-sm text-muted-foreground hover:underline">
            Privacy Policy
          </a>
        </div>
      </div>
      <MadeWithDyad />
    </footer>
  );
};

export default Footer;