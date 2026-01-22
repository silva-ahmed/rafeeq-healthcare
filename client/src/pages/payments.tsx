import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CreditCard, ShieldCheck, Plus, Trash2 } from "lucide-react";

export default function Payments() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl animate-in fade-in duration-500">
      <h1 className="font-display font-bold text-3xl mb-8">Payment Methods</h1>

      <div className="grid md:grid-cols-[2fr_1fr] gap-8">
        <div className="space-y-6">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle>Saved Cards</CardTitle>
              <CardDescription>Manage your payment methods for appointments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border rounded-xl p-4 flex items-center justify-between bg-white hover:border-primary/50 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center text-white text-[10px] font-bold tracking-widest">
                    VISA
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Visa ending in 4242</p>
                    <p className="text-sm text-muted-foreground">Expires 12/28</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded font-medium">Default</span>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="border rounded-xl p-4 flex items-center justify-between bg-white hover:border-primary/50 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center text-gray-600 text-[10px] font-bold">
                    AMEX
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Amex ending in 1005</p>
                    <p className="text-sm text-muted-foreground">Expires 09/26</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-red-500">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <Button variant="outline" className="w-full border-dashed h-12 gap-2 mt-4 hover:bg-gray-50 text-muted-foreground">
                <Plus className="w-4 h-4" /> Add New Card
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle>Insurance Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-4">
                <ShieldCheck className="w-6 h-6 text-blue-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-blue-900">Blue Cross Blue Shield</h4>
                  <p className="text-sm text-blue-700">PPO Plan • ID: XYE88299200</p>
                  <p className="text-xs text-blue-600 mt-2">Verified active coverage</p>
                </div>
                <Button variant="ghost" size="sm" className="ml-auto text-blue-700 hover:text-blue-900 hover:bg-blue-100">
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-muted/30 border-none shadow-none">
            <CardHeader>
              <CardTitle className="text-lg">Billing Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex justify-between items-center text-sm">
                 <span className="text-muted-foreground">Next appointment charge</span>
                 <span className="font-medium">$150.00</span>
               </div>
               <div className="flex justify-between items-center text-sm">
                 <span className="text-muted-foreground">Estimated insurance</span>
                 <span className="font-medium text-green-600">-$120.00</span>
               </div>
               <div className="border-t pt-4 flex justify-between items-center font-bold">
                 <span>Est. Total</span>
                 <span>$30.00</span>
               </div>
               <p className="text-xs text-muted-foreground pt-2">
                 *Final charges depend on insurance processing.
               </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}