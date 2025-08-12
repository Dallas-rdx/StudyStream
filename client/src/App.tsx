import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import Home from "@/pages/home";
import PostDetail from "@/pages/post-detail";
import Admin from "@/pages/admin";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/posts/:slug" component={PostDetail} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 transition-colors duration-200">
            <Header />
            <Toaster />
            <Router />
            
            {/* Footer */}
            <footer className="bg-slate-900 text-slate-300 py-12 mt-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {/* Brand */}
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                        <i className="fas fa-graduation-cap text-white text-xl"></i>
                      </div>
                      <span className="text-2xl font-bold text-white">StudyHub</span>
                    </div>
                    <p className="text-slate-400 mb-4">
                      Empowering students with quality educational content and study resources to achieve academic excellence.
                    </p>
                    <div className="flex space-x-4">
                      <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                        <i className="fab fa-facebook-f"></i>
                      </a>
                      <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                        <i className="fab fa-twitter"></i>
                      </a>
                      <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                        <i className="fab fa-instagram"></i>
                      </a>
                      <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                        <i className="fab fa-youtube"></i>
                      </a>
                    </div>
                  </div>

                  {/* Quick Links */}
                  <div>
                    <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                    <ul className="space-y-2">
                      <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                    </ul>
                  </div>

                  {/* Categories */}
                  <div>
                    <h4 className="text-white font-semibold mb-4">Categories</h4>
                    <ul className="space-y-2">
                      <li><a href="#" className="hover:text-primary transition-colors">Mathematics</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">Science</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">Programming</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">Languages</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">History</a></li>
                    </ul>
                  </div>

                  {/* Resources */}
                  <div>
                    <h4 className="text-white font-semibold mb-4">Resources</h4>
                    <ul className="space-y-2">
                      <li><a href="#" className="hover:text-primary transition-colors">Study Guides</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">Practice Tests</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">Video Tutorials</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">PDF Downloads</a></li>
                      <li><a href="#" className="hover:text-primary transition-colors">Community Forum</a></li>
                    </ul>
                  </div>
                </div>

                <div className="border-t border-slate-800 mt-8 pt-8 text-center">
                  <p className="text-slate-400">
                    &copy; 2023 StudyHub. All rights reserved. Built with ❤️ for students worldwide.
                  </p>
                </div>
              </div>
            </footer>
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
