import { Package2 } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="flex items-center justify-between p-4 px-6 border-b bg-white dark:bg-gray-900 sticky top-0 z-10">
      <Link to="/" className="flex items-center gap-2 font-semibold">
        <Package2 className="h-6 w-6" />
        <span>Product Inc.</span>
      </Link>
      <nav className="hidden md:flex gap-6">
        <Link
          to="#"
          className="text-sm font-medium hover:underline underline-offset-4"
        >
          Products
        </Link>
        <Link
          to="#"
          className="text-sm font-medium text-muted-foreground hover:underline underline-offset-4"
        >
          About
        </Link>
        <Link
          to="#"
          className="text-sm font-medium text-muted-foreground hover:underline underline-offset-4"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
};

export default Header;