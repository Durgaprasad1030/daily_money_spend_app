import { NavigatorScreenParams } from '@react-navigation/native';
import { Transaction, SavingsGoal, Savings } from './index';

export type BottomTabParamList = {
  Dashboard: undefined;
  Expenses: undefined;
  Savings: undefined;
  Analytics: undefined;
  Reports: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<BottomTabParamList>;
  AddExpense: { transactionToEdit?: Transaction };
  AddSavings: { savingsToEdit?: Savings };
  AddGoal: { goalToEdit?: SavingsGoal };
  GoalDetails: { goal: SavingsGoal };
  Journal: undefined;
};
