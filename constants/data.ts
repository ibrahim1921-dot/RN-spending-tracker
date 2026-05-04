type Category = "food" | "transport" | "airtime" | "school";

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string;
};

export const initialExpenses: Expense[] = [
  {
    id: "1",
    title: "Hajia Amina Awaakye",
    amount: 35,
    category: "food",
    date: "Mon, 28 Apr",
  },
  {
    id: "2",
    title: "Trotro to Kejetia",
    amount: 5,
    category: "transport",
    date: "Mon, 28 Apr",
  },
  {
    id: "3",
    title: "MTN Mobile Data",
    amount: 50,
    category: "airtime",
    date: "Tue, 29 Apr",
  },
  {
    id: "4",
    title: "Kenkey & Tilapia",
    amount: 80,
    category: "food",
    date: "Tue, 29 Apr",
  },
  {
    id: "5",
    title: "KNUST Photocopy",
    amount: 10,
    category: "school",
    date: "Wed, 30 Apr",
  },
  {
    id: "6",
    title: "Trotro to Campus",
    amount: 5,
    category: "transport",
    date: "Wed, 30 Apr",
  },
  {
    id: "7",
    title: "Vodafone Airtime",
    amount: 20,
    category: "airtime",
    date: "Thu, 1 May",
  },
  {
    id: "8",
    title: "Banku & Tilapia",
    amount: 70,
    category: "food",
    date: "Thu, 1 May",
  },
  {
    id: "9",
    title: "KNUST Textbook",
    amount: 120,
    category: "school",
    date: "Fri, 2 May",
  },
  {
    id: "10",
    title: "Trotro to Kejetia",
    amount: 5,
    category: "transport",
    date: "Fri, 2 May",
  }
];
