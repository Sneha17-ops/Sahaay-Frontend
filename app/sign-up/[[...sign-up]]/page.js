import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/80 via-transparent to-[#020617] z-0" />
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[url('/assets/images/grid.svg')] opacity-10 pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-md mt-10 mb-10">
        <div className="text-center mb-8">
          <img src="/assets/images/3D Sahaay logo with shield emblem.png" alt="Logo" className="w-16 h-16 mx-auto mb-4 drop-shadow-2xl" />
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
            Create an Account
          </h1>
          <p className="text-gray-400">Join the emergency response network.</p>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] flex justify-center">
          <SignUp 
            routing="path" 
            path="/sign-up" 
            signInUrl="/sign-in"
            fallbackRedirectUrl="/dashboard"
            appearance={{
              baseTheme: "dark",
              variables: {
                colorPrimary: "#3b82f6",
                colorBackground: "transparent",
                colorText: "#ffffff",
                colorTextSecondary: "#9ca3af",
                colorInputBackground: "rgba(255, 255, 255, 0.05)",
                colorInputBorder: "rgba(255, 255, 255, 0.1)",
              },
              elements: {
                card: "bg-transparent shadow-none p-0 w-full",
                headerTitle: "hidden",
                headerSubtitle: "hidden",
                socialButtonsBlockButton: "bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all",
                socialButtonsBlockButtonText: "font-medium text-white",
                dividerLine: "bg-white/10",
                dividerText: "text-gray-500",
                formFieldLabel: "text-gray-300",
                formFieldInput: "bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500/50 transition-all",
                formButtonPrimary: "bg-blue-600 hover:bg-blue-500 text-white rounded-lg py-3 font-semibold shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all",
                footerActionText: "text-gray-400",
                footerActionLink: "text-blue-400 hover:text-blue-300",
                identityPreviewText: "text-white",
                identityPreviewEditButtonIcon: "text-blue-400",
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}
