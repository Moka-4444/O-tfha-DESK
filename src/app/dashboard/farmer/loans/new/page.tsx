"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { loanRequestsService } from "@/features/loanRequests/services";

const requestLoanSchema = z.object({
    amount: z.number().min(100, "Minimum loan amount is 100"),
    purpose: z.string().min(10, "Please provide a detailed purpose for the loan"),
});

type RequestLoanFormValues = z.infer<typeof requestLoanSchema>;

export default function RequestLoanPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<RequestLoanFormValues>({
        resolver: zodResolver(requestLoanSchema),
        defaultValues: {
            amount: 1000,
            purpose: "",
        },
    });

    const onSubmit = async (data: RequestLoanFormValues) => {
        setIsSubmitting(true);
        try {
            await loanRequestsService.create({
                applicantId: "farmer-1", // TODO: Get from auth
                amount: data.amount,
                currency: "USD",
                status: "submitted",
                purpose: data.purpose,
            });

            toast({
                title: "Loan Requested",
                description: "Your loan request has been submitted successfully.",
            });
            router.push("/dashboard/farmer/loans");
        } catch (error) {
            console.error("Failed to request loan:", error);
            toast({
                title: "Error",
                description: "Failed to submit loan request. Please try again.",
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Request a Loan</CardTitle>
                    <CardDescription>Submit a request for agricultural financing.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="amount">Loan Amount (USD)</Label>
                            <Input
                                id="amount"
                                type="number"
                                {...form.register("amount", { valueAsNumber: true })}
                            />
                            {form.formState.errors.amount && (
                                <p className="text-sm text-destructive">{form.formState.errors.amount.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="purpose">Purpose of Loan</Label>
                            <Textarea
                                id="purpose"
                                placeholder="Describe what you need the funds for (e.g., seeds, equipment, irrigation)..."
                                {...form.register("purpose")}
                            />
                            {form.formState.errors.purpose && (
                                <p className="text-sm text-destructive">{form.formState.errors.purpose.message}</p>
                            )}
                        </div>

                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Submit Request
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
