import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Heart, Facebook, Mail } from "lucide-react";
import { Link } from "wouter";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4">
      <Card className="w-full max-w-md border-none shadow-2xl">
        <CardHeader className="space-y-1 text-center pb-8">
          <div className="mx-auto bg-primary/10 p-3 rounded-2xl w-fit mb-4">
            <Heart className="w-8 h-8 text-primary fill-primary/20" />
          </div>
          <CardTitle className="text-2xl font-bold font-display">Welcome to Kindred</CardTitle>
          <CardDescription className="text-base">
            Sign in to manage your family's care
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="parents" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 h-12 bg-muted/50 p-1">
              <TabsTrigger value="parents" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Parents</TabsTrigger>
              <TabsTrigger value="specialists" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Specialists</TabsTrigger>
            </TabsList>

            <TabsContent value="parents" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" placeholder="name@example.com" className="h-11 bg-gray-50 border-gray-200" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                </div>
                <Input id="password" type="password" className="h-11 bg-gray-50 border-gray-200" />
              </div>
              <Button className="w-full h-11 text-base bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">Sign In</Button>
              
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-muted-foreground">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-11 hover:bg-gray-50 border-gray-200">
                  <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
                  Google
                </Button>
                <Button variant="outline" className="h-11 hover:bg-gray-50 border-gray-200">
                  <Facebook className="mr-2 h-4 w-4 text-blue-600" />
                  Facebook
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="specialists">
              <div className="p-6 text-center space-y-4 bg-gray-50 rounded-xl border border-dashed">
                <p className="text-sm text-muted-foreground">Are you a healthcare provider?</p>
                <Button variant="outline" className="w-full">Access Provider Portal</Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="justify-center border-t p-6">
          <p className="text-sm text-muted-foreground">
            Don't have an account? <Link href="/register"><a className="text-primary font-semibold hover:underline">Sign up</a></Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}