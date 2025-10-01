import { Button } from "../ui/button";

export const Navbar = () => {
  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-300 px-4">
      <h1>QnA</h1>
      <h1>
        <Button>Sign in</Button>
      </h1>
    </header>
  );
};
