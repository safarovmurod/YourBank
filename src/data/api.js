import {
  AccountBalanceWallet,
  Savings,
  RequestQuote,
  Payments,
  TrendingUp,
  HomeWork,
  School,
  RocketLaunch,
  WaterfallChart,
  Storefront,
  CreditCard,
} from "@mui/icons-material";

export const menuList = [
  { id: 1, name: "Home" },
  { id: 2, name: "Careers" },
  { id: 3, name: "About" },
  { id: 4, name: "Security" },
];

export const transactionList = [
  { id: 1, name: "Joel Kenley", price: "-$68.00", faded: false },
  { id: 2, name: "Mark Smith", price: "-$68.00", faded: true },
  { id: 3, name: "Lenen Roy", price: "-$68.00", faded: true },
];

export const currencyList = [
  { id: 1, name: "INR", full: "Indian Rupees", value: "5,0000", flag: "IN" },
  { id: 2, name: "USD", full: "United States Dollar", value: "12.00", flag: "US" },
];

export const productList = [
  {
    id: 1,
    icon: AccountBalanceWallet,
    title: "Checking Accounts",
    text: "Enjoy easy and convenient access to your funds with our range of checking account options. Benefit from features such as online and mobile banking, debit cards, and free ATM access.",
  },
  {
    id: 2,
    icon: Savings,
    title: "Savings Accounts",
    text: "Build your savings with our competitive interest rates and flexible savings account options. Whether you're saving for a specific goal or want to grow your wealth over time, we have the right account for you.",
  },
  {
    id: 3,
    icon: RequestQuote,
    title: "Loans and Mortgages",
    text: "Realize your dreams with our flexible loan and mortgage options. From personal loans to home mortgages, our experienced loan officers are here to guide you through the application process and help you secure the funds you need.",
  },
];

export const personalList = [
  { id: 1, icon: Payments, title: "Managing Personal Finances" },
  { id: 2, icon: TrendingUp, title: "Saving for the Future" },
  { id: 3, icon: HomeWork, title: "Homeownership" },
  { id: 4, icon: School, title: "Education Funding" },
];

export const businessList = [
  { id: 1, icon: RocketLaunch, title: "Startups and Entrepreneurs" },
  { id: 2, icon: WaterfallChart, title: "Cash Flow Management" },
  { id: 3, icon: Storefront, title: "Business Expansion" },
  { id: 4, icon: CreditCard, title: "Payment Solutions" },
];

export const personalStatList = [
  { id: 1, value: "78%", title: "Secure Retirement Planning" },
  { id: 2, value: "63%", title: "Manageable Debt Consolidation" },
  { id: 3, value: "91%", title: "Reducing Financial burdens" },
];

export const businessStatList = [
  { id: 1, value: "65%", title: "Cash Flow Management" },
  { id: 2, value: "70%", title: "Drive Business Expansion" },
  { id: 3, value: "45%", title: "Streamline payroll processing" },
];

export const faqList = [
  {
    id: 1,
    title: "How do I open an account with YourBank?",
    text: "Opening an account with YourBank is easy. Simply visit our website and click on the \"Open an Account\" button. Follow the prompts, provide the required information, and complete the application process. If you have any questions or need assistance, our customer support team is available to help.",
  },
  {
    id: 2,
    title: "What documents do I need to provide to apply for a loan?",
    text: "The documents required for a loan application may vary depending on the type of loan you are applying for. Generally, you will need to provide identification documents (such as a passport or driver's license), proof of income (such as pay stubs or tax returns), and information about the collateral (if applicable). Our loan officers will guide you through the specific requirements during the application process.",
  },
  {
    id: 3,
    title: "How can I access my accounts online?",
    text: "Accessing your accounts online is simple and secure. Visit our website and click on the \"Login\" button. Enter your username and password to access your accounts. If you haven't registered for online banking, click on the \"Enroll Now\" button and follow the registration process. If you need assistance, our customer support team is available to guide you.",
  },
  {
    id: 4,
    title: "Are my transactions and personal information secure?",
    text: "At YourBank, we prioritize the security of your transactions and personal information. We employ industry-leading encryption and multi-factor authentication to ensure that your data is protected. Additionally, we regularly update our security measures to stay ahead of emerging threats.",
  },
];

export const reviewList = [
  {
    id: 1,
    name: "Sara T",
    text: "YourBank has been my trusted financial partner for years. Their personalized service and innovative digital banking solutions have made managing my finances a breeze.",
  },
  {
    id: 2,
    name: "John D",
    text: "I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed. Their expert guidance and tailored solutions have been invaluable.",
  },
  {
    id: 3,
    name: "Emily G",
    text: "I love the convenience of YourBank's mobile banking app. It allows me to stay on top of my finances and make transactions on the go. The app is user-friendly and secure, giving me peace of mind.",
  },
];
