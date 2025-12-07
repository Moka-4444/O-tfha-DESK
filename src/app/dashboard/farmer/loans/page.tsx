"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function FarmerLoansPage() {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold md:text-2xl">Loan Requests</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Request Loan
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Your Loans</CardTitle>
                    <CardDescription>
                        Track the status of your financial assistance requests.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Reference</TableHead>
                                <TableHead>Purpose</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell className="font-medium">LN-2024-001</TableCell>
                                <TableCell>Seeds & Fertilizer</TableCell>
                                <TableCell>$5,000.00</TableCell>
                                <TableCell>
                                    <Badge variant="secondary">Pending Review</Badge>
                                </TableCell>
                                <TableCell className="text-right">2024-03-15</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell className="font-medium">LN-2023-089</TableCell>
                                <TableCell>Tractor Repair</TableCell>
                                <TableCell>$1,200.00</TableCell>
                                <TableCell>
                                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Approved</Badge>
                                </TableCell>
                                <TableCell className="text-right">2023-11-02</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
