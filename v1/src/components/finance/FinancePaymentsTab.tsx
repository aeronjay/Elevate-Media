import React, { useMemo, useState } from 'react';
import {
  CircleDollarSign,
  Plus,
  ReceiptText,
  WalletCards
} from 'lucide-react';

type PaymentStatus = 'Scheduled' | 'Paid' | 'Overdue';

interface ContractorPayment {
  id: string;
  contractor: string;
  service: string;
  amount: number;
  dueDate: string;
  method: string;
  status: PaymentStatus;
}

interface ExpenseEntry {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  submittedBy: string;
}

interface ExpenseFormState {
  category: string;
  description: string;
  amount: string;
  date: string;
  submittedBy: string;
}

const paymentStatusStyles: Record<PaymentStatus, string> = {
  Paid: 'bg-emerald-100 text-emerald-700',
  Scheduled: 'bg-indigo-100 text-indigo-700',
  Overdue: 'bg-rose-100 text-rose-700'
};

function createInitialPayments(): ContractorPayment[] {
  return [
    {
      id: 'pay-1',
      contractor: 'Lina Park',
      service: 'UGC Creator Management',
      amount: 2400,
      dueDate: '2026-04-25',
      method: 'ACH',
      status: 'Scheduled'
    },
    {
      id: 'pay-2',
      contractor: 'Mateo Alvarez',
      service: 'Video Editing',
      amount: 1800,
      dueDate: '2026-04-20',
      method: 'Bank Transfer',
      status: 'Paid'
    },
    {
      id: 'pay-3',
      contractor: 'Aisha Bello',
      service: 'Copywriting',
      amount: 950,
      dueDate: '2026-04-17',
      method: 'Wise',
      status: 'Overdue'
    }
  ];
}

function createInitialExpenses(): ExpenseEntry[] {
  return [
    {
      id: 'exp-1',
      category: 'Software',
      description: 'Design subscription',
      amount: 129,
      date: '2026-04-21',
      submittedBy: 'Alex Morgan'
    },
    {
      id: 'exp-2',
      category: 'Ads',
      description: 'Internal lead generation campaign',
      amount: 620,
      date: '2026-04-22',
      submittedBy: 'Jordan Reyes'
    },
    {
      id: 'exp-3',
      category: 'Operations',
      description: 'Team workspace rental',
      amount: 410,
      date: '2026-04-18',
      submittedBy: 'Marco Liu'
    }
  ];
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

export function FinancePaymentsTab() {
  const [payments, setPayments] = useState<ContractorPayment[]>(createInitialPayments);
  const [expenses, setExpenses] = useState<ExpenseEntry[]>(createInitialExpenses);
  const [expenseForm, setExpenseForm] = useState<ExpenseFormState>({
    category: '',
    description: '',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    submittedBy: 'Alex Morgan'
  });

  const totalContractorPayout = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const pendingPayout = payments
    .filter((payment) => payment.status !== 'Paid')
    .reduce((sum, payment) => sum + payment.amount, 0);
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const paymentTracker = useMemo(() => {
    const contractorRows = payments.map((payment) => ({
      id: payment.id,
      type: 'Contractor Payment',
      owner: payment.contractor,
      description: payment.service,
      amount: payment.amount,
      date: payment.dueDate,
      status: payment.status
    }));

    const expenseRows = expenses.map((expense) => ({
      id: expense.id,
      type: 'Expense',
      owner: expense.submittedBy,
      description: expense.description,
      amount: expense.amount,
      date: expense.date,
      status: 'Logged' as const
    }));

    return [...contractorRows, ...expenseRows].sort((a, b) => b.date.localeCompare(a.date));
  }, [payments, expenses]);

  const handleExpenseSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const amount = Number(expenseForm.amount);
    if (Number.isNaN(amount) || amount <= 0) return;

    setExpenses((previous) => [
      {
        id: `exp-${Date.now()}`,
        category: expenseForm.category.trim() || 'General',
        description: expenseForm.description.trim(),
        amount,
        date: expenseForm.date,
        submittedBy: expenseForm.submittedBy
      },
      ...previous
    ]);

    setExpenseForm((previous) => ({
      ...previous,
      category: '',
      description: '',
      amount: '',
      date: new Date().toISOString().slice(0, 10)
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
          Finance &amp; Payments
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          CEO-only financial control center for contractor payouts, expense logging, and master
          payment tracking.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          title="Total Contractor Payouts"
          value={formatCurrency(totalContractorPayout)}
          Icon={WalletCards}
        />
        <MetricCard
          title="Pending / Overdue Payouts"
          value={formatCurrency(pendingPayout)}
          Icon={CircleDollarSign}
        />
        <MetricCard
          title="Logged Expenses"
          value={formatCurrency(totalExpenses)}
          Icon={ReceiptText}
        />
      </div>

      <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Contractor Payments</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-3 py-2 text-left font-medium">Contractor</th>
                <th className="px-3 py-2 text-left font-medium">Service</th>
                <th className="px-3 py-2 text-left font-medium">Method</th>
                <th className="px-3 py-2 text-left font-medium">Due Date</th>
                <th className="px-3 py-2 text-left font-medium">Amount</th>
                <th className="px-3 py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {payments.map((payment) => (
                <tr key={payment.id}>
                  <td className="px-3 py-2 text-gray-900">{payment.contractor}</td>
                  <td className="px-3 py-2 text-gray-700">{payment.service}</td>
                  <td className="px-3 py-2 text-gray-700">{payment.method}</td>
                  <td className="px-3 py-2 text-gray-700">{payment.dueDate}</td>
                  <td className="px-3 py-2 text-gray-900">{formatCurrency(payment.amount)}</td>
                  <td className="px-3 py-2">
                    <select
                      value={payment.status}
                      onChange={(event) =>
                        setPayments((previous) =>
                          previous.map((entry) =>
                            entry.id === payment.id
                              ? { ...entry, status: event.target.value as PaymentStatus }
                              : entry
                          )
                        )
                      }
                      className={`rounded-full px-2 py-1 text-xs font-medium ${paymentStatusStyles[payment.status]}`}
                    >
                      <option value="Scheduled">Scheduled</option>
                      <option value="Paid">Paid</option>
                      <option value="Overdue">Overdue</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm xl:col-span-1">
          <h2 className="text-lg font-semibold text-gray-900">Expense Logging</h2>
          <form onSubmit={handleExpenseSubmit} className="mt-4 space-y-3">
            <div>
              <label htmlFor="expense-category" className="text-xs font-medium text-gray-600">
                Category
              </label>
              <input
                id="expense-category"
                value={expenseForm.category}
                onChange={(event) =>
                  setExpenseForm((previous) => ({ ...previous, category: event.target.value }))
                }
                placeholder="Software, Ops, Ads..."
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="expense-description" className="text-xs font-medium text-gray-600">
                Description
              </label>
              <input
                id="expense-description"
                value={expenseForm.description}
                onChange={(event) =>
                  setExpenseForm((previous) => ({ ...previous, description: event.target.value }))
                }
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="expense-amount" className="text-xs font-medium text-gray-600">
                  Amount
                </label>
                <input
                  id="expense-amount"
                  type="number"
                  min={1}
                  value={expenseForm.amount}
                  onChange={(event) =>
                    setExpenseForm((previous) => ({ ...previous, amount: event.target.value }))
                  }
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="expense-date" className="text-xs font-medium text-gray-600">
                  Date
                </label>
                <input
                  id="expense-date"
                  type="date"
                  value={expenseForm.date}
                  onChange={(event) =>
                    setExpenseForm((previous) => ({ ...previous, date: event.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label htmlFor="expense-owner" className="text-xs font-medium text-gray-600">
                Submitted by
              </label>
              <select
                id="expense-owner"
                value={expenseForm.submittedBy}
                onChange={(event) =>
                  setExpenseForm((previous) => ({ ...previous, submittedBy: event.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              >
                <option value="Alex Morgan">Alex Morgan</option>
                <option value="Jordan Reyes">Jordan Reyes</option>
                <option value="Marco Liu">Marco Liu</option>
                <option value="Priya Shah">Priya Shah</option>
              </select>
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              <Plus className="h-4 w-4" />
              Log Expense
            </button>
          </form>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm xl:col-span-2">
          <h2 className="text-lg font-semibold text-gray-900">Master Payment Tracker</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Type</th>
                  <th className="px-3 py-2 text-left font-medium">Owner</th>
                  <th className="px-3 py-2 text-left font-medium">Description</th>
                  <th className="px-3 py-2 text-left font-medium">Date</th>
                  <th className="px-3 py-2 text-left font-medium">Amount</th>
                  <th className="px-3 py-2 text-left font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {paymentTracker.map((entry) => (
                  <tr key={entry.id}>
                    <td className="px-3 py-2 text-gray-900">{entry.type}</td>
                    <td className="px-3 py-2 text-gray-700">{entry.owner}</td>
                    <td className="px-3 py-2 text-gray-700">{entry.description}</td>
                    <td className="px-3 py-2 text-gray-700">{entry.date}</td>
                    <td className="px-3 py-2 text-gray-900">{formatCurrency(entry.amount)}</td>
                    <td className="px-3 py-2 text-gray-700">{entry.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  Icon
}: {
  title: string;
  value: string;
  Icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{title}</p>
        <Icon className="h-4 w-4 text-indigo-600" />
      </div>
      <p className="mt-2 text-2xl font-semibold text-gray-900">{value}</p>
    </div>
  );
}
