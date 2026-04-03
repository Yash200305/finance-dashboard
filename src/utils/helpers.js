export const calculateTotals = (transactions) => {
  return transactions.reduce(
    (acc, curr) => {
      if (curr.type === 'income') {
        acc.income += curr.amount;
        acc.balance += curr.amount;
      } else {
        acc.expenses += curr.amount;
        acc.balance -= curr.amount;
      }
      return acc;
    },
    { income: 0, expenses: 0, balance: 0 }
  );
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};