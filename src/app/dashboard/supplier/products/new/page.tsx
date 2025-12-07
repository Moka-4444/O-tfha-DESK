"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { ProductService } from "@/features/products/services/product.service";
import { CreateProductSchema, CreateProduct } from "@/features/products/types";

export default function AddProductPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<CreateProduct>({
        resolver: zodResolver(CreateProductSchema),
        defaultValues: {
            name: "",
            description: "",
            price: 0,
            stock: 0,
            categoryId: "general", // TODO: Fetch categories and use dropdown
            supplierId: "supplier-1", // TODO: Get from auth
            currency: "USD",
            images: ["https://placehold.co/600x400"], // Placeholder image
            sku: `SKU-${Date.now()}`,
            status: "active",
            isOrganic: false,
        },
    });

    const onSubmit = async (data: CreateProduct) => {
        setIsSubmitting(true);
        try {
            await ProductService.create(data);
            toast({
                title: "Product created",
                description: "Your product has been added successfully.",
            });
            router.push("/dashboard/supplier/products");
        } catch (error) {
            console.error("Failed to create product:", error);
            toast({
                title: "Error",
                description: "Failed to create product. Please try again.",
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
                    <CardTitle>Add New Product</CardTitle>
                    <CardDescription>Create a new product listing.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Product Name</Label>
                            <Input id="name" {...form.register("name")} />
                            {form.formState.errors.name && (
                                <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" {...form.register("description")} />
                            {form.formState.errors.description && (
                                <p className="text-sm text-destructive">{form.formState.errors.description.message}</p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="price">Price</Label>
                                <Input
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    {...form.register("price", { valueAsNumber: true })}
                                />
                                {form.formState.errors.price && (
                                    <p className="text-sm text-destructive">{form.formState.errors.price.message}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="stock">Stock</Label>
                                <Input
                                    id="stock"
                                    type="number"
                                    {...form.register("stock", { valueAsNumber: true })}
                                />
                                {form.formState.errors.stock && (
                                    <p className="text-sm text-destructive">{form.formState.errors.stock.message}</p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="imageUrl">Image URL</Label>
                            <Input
                                id="imageUrl"
                                placeholder="https://..."
                                {...form.register("images.0")}
                            />
                            <p className="text-xs text-muted-foreground">Enter a direct link to your product image.</p>
                            {form.formState.errors.images && (
                                <p className="text-sm text-destructive">{form.formState.errors.images.message}</p>
                            )}
                        </div>

                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Create Product
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
