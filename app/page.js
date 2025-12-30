"use client"
import { Button } from "@/components/ui/button";
import { SignInButton, SignUpButton, useUser, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Sparkles, Wand2, Zap, ArrowRight } from "lucide-react";

export default function Home() {
  const { isSignedIn, user } = useUser();
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="p-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Wand2 className="h-8 w-8 text-purple-600" />
          <h1 className="text-2xl font-bold text-purple-800">AI Room Redesign</h1>
        </div>
        <div className="flex gap-3">
          {isSignedIn ? (
            <div className="flex items-center gap-3">
              <Link href="/dashboard">
                <Button>Dashboard</Button>
              </Link>
              <UserButton afterSignOutUrl="/" />
            </div>
          ) : (
            <>
              <Link href="/sign-in">
                <Button variant="outline">Sign In</Button>
              </Link>
              <Link href="/sign-up">
                <Button>Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Transform Your Space with
            <span className="text-purple-600 dark:text-purple-400"> AI Magic</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Upload a photo of your room and watch as AI instantly reimagines it with stunning new designs. 
            Choose from multiple styles and get professional results in seconds.
          </p>
          
          {isSignedIn ? (
            <Link href="/dashboard/create-new">
              <Button size="lg" className="text-lg px-8 py-4">
                Start Redesigning <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          ) : (
            <Link href="/sign-up">
              <Button size="lg" className="text-lg px-8 py-4">
                Start Redesigning <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          )}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 max-w-5xl mx-auto">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
            <Sparkles className="h-12 w-12 text-purple-600 dark:text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3 dark:text-white">AI-Powered Design</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Advanced AI analyzes your space and generates multiple design options tailored to your preferences.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
            <Zap className="h-12 w-12 text-purple-600 dark:text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3 dark:text-white">Instant Results</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Get professional-quality room designs in seconds. No waiting, no lengthy consultations.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
            <Wand2 className="h-12 w-12 text-purple-600 dark:text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3 dark:text-white">Multiple Styles</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Choose from modern, traditional, minimalist, bohemian, and more design styles to match your taste.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-purple-600 text-white rounded-2xl p-12 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Space?</h3>
          <p className="text-lg mb-6 opacity-90">
            Join thousands of users who have already redesigned their rooms with AI
          </p>
          {isSignedIn ? (
            <Link href="/dashboard/create-new">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                Go to Dashboard
              </Button>
            </Link>
          ) : (
            <Link href="/sign-up">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                Get Started Free
              </Button>
            </Link>
          )}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-purple-800 text-white py-6 mt-20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm opacity-90">Made with ❤️ by Batch 20</p>
        </div>
      </footer>
    </div>
  );
}
