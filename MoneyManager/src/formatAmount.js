const currencyFormat = new Intl.NumberFormat('en-IN', {style: 'currency', currency: 'INR'})

export const formatAmount = amountInPaise => currencyFormat.format(amountInPaise / 100)
