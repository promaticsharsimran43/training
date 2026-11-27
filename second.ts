function generateInvoice(
    amount: number,
    tax_rate: number = 0.18,
    discountCode?: string
): string {
    const total = amount + amount * tax_rate;
    return discountCode ? `Total amount: ${total}   use Code : ${discountCode}`
        : `Total amount : ${amount}`;
}