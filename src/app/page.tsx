import { AuthForm } from "@/components/auth-form";
import { Icons } from "@/components/icons";

export default function LoginPage() {
  return (
    <div className="relative h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
        <div className="absolute inset-0 bg-primary" />
        <div className="relative z-20 flex items-center text-lg font-medium">
          <Icons.logo className="mr-2 h-8 w-8" />
          Campus Clash Chess
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              &ldquo;The only thing chess players have in common is chess.&rdquo;
            </p>
            <footer className="text-sm">Savielly Tartakower</footer>
          </blockquote>
        </div>
      </div>
      <div className="p-8 lg:p-8 h-full flex items-center">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            <AuthForm />
        </div>
      </div>
    </div>
  );
}
