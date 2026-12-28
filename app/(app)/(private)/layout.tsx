import { auth } from "@clerk/nextjs/server";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default async function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  if (!userId) {
    return (
      <div>
        <h1 className="text-2xl font-bold py-4">Sign in to continue</h1>
        <p className="pb-4">Sign in to see your applications and notes.</p>
        <div className="flex gap-2 text-center">
          <SignInButton>
            <Button
              className="flex-1 border-2 border-gray-300"
              variant="outline"
            >
              Sign in
            </Button>
          </SignInButton>
          <SignUpButton>
            <Button
              className="flex-1 border-2 border-gray-300"
              variant="outline"
            >
              Create a free account
            </Button>
          </SignUpButton>
        </div>
      </div>
    );
  }
  return children;
}
