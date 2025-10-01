import { useState } from "react";
import { X, Smartphone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface CheckoutProps {
  total: number;
  onClose: () => void;
  onSuccess: () => void;
}

const Checkout = ({ total, onClose, onSuccess }: CheckoutProps) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error("Please enter a valid phone number");
      return;
    }

    setIsProcessing(true);

    // Simulate M-Pesa processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      setTimeout(() => {
        toast.success("Payment successful! Your order is being prepared.", {
          duration: 5000,
        });
        onSuccess();
        onClose();
      }, 2000);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      <div 
        className="absolute inset-0 bg-primary/20 backdrop-blur-sm"
        onClick={!isProcessing ? onClose : undefined}
      />
      <div className="relative w-full max-w-md bg-card rounded-2xl shadow-elegant p-8 m-4 animate-scale-in">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          disabled={isProcessing}
          className="absolute top-4 right-4 hover:bg-muted"
        >
          <X className="w-5 h-5" />
        </Button>

        {!isSuccess ? (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-accent-foreground" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-2">
                M-Pesa Payment
              </h2>
              <p className="text-muted-foreground">
                Enter your phone number to complete the payment
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="phone" className="text-base mb-2 block">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="0712345678"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  disabled={isProcessing}
                  className="h-12 text-lg"
                  maxLength={10}
                />
                <p className="text-sm text-muted-foreground mt-2">
                  Enter your M-Pesa registered number
                </p>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Amount</span>
                  <span className="text-2xl font-bold text-accent">
                    KSh {total.toLocaleString()}
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isProcessing}
                className="w-full bg-gradient-accent hover:opacity-90 text-accent-foreground text-lg py-6 shadow-glow"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin mr-2" />
                    Processing Payment...
                  </>
                ) : (
                  "Pay with M-Pesa"
                )}
              </Button>

              {isProcessing && (
                <p className="text-center text-sm text-muted-foreground animate-pulse">
                  Check your phone for M-Pesa prompt...
                </p>
              )}
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-scale-in">
              <CheckCircle2 className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-foreground mb-3">
              Payment Successful!
            </h2>
            <p className="text-muted-foreground text-lg">
              Your order is being prepared
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
