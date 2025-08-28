import { aprTiers, termOptions } from "./consts";

const getAPRPercentage = (amount: number) => {
  const tier = aprTiers.find(t => amount >= t.min && amount <= t.max);
  if (!tier) throw new Error("Amount out of range");
  return tier.rate;
}

const getRepaymentAmount = (amount: number, termIndex: number) => {
    const months = termOptions[termIndex];
    if (!months) throw new Error("Invalid term index");

    const apr = getAPRPercentage(amount);
    const monthlyRate = apr / 100 / 12;

    const factor = Math.pow(1 + monthlyRate, months);
    const monthlyPayment = amount * (monthlyRate * factor) / (factor - 1);

    return Math.round(monthlyPayment * 100) / 100;
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(
        amount,
    )
}

export {
    getAPRPercentage,
    getRepaymentAmount,
    formatCurrency
}