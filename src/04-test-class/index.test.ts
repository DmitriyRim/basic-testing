// Uncomment the code below and write your tests
import {
  type BankAccount,
  getBankAccount,
  InsufficientFundsError,
  TransferFailedError,
} from '.';
import lodash from 'lodash';

describe('BankAccount', () => {
  const startingBalance = 100;
  let bankAccount: BankAccount;

  beforeEach(() => {
    bankAccount = getBankAccount(startingBalance);
  });

  test('should create account with initial balance', () => {
    expect(bankAccount.getBalance()).toBe(startingBalance);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    expect(() => bankAccount.withdraw(startingBalance + 10)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring more than balance', () => {
    const transferClient = getBankAccount(0);

    expect(() =>
      bankAccount.transfer(startingBalance + 4, transferClient),
    ).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring to the same account', () => {
    expect(() =>
      bankAccount.transfer(startingBalance + 4, bankAccount),
    ).toThrow(TransferFailedError);
  });

  test('should deposit money', () => {
    bankAccount.deposit(10);
    expect(bankAccount.getBalance()).toBe(startingBalance + 10);
  });

  test('should withdraw money', () => {
    expect(bankAccount.withdraw(10).getBalance()).toBe(startingBalance - 10);
  });

  test('should transfer money', () => {
    const transferAmount = 50;
    const transferBankAccount = getBankAccount(0);

    bankAccount.transfer(transferAmount, transferBankAccount);

    expect(bankAccount.getBalance()).toBe(startingBalance - transferAmount);
    expect(transferBankAccount.getBalance()).toBe(transferAmount);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const spy = jest.spyOn(lodash, 'random');
    spy
      .mockImplementationOnce(() => startingBalance)
      .mockImplementationOnce(() => 1);

    expect(await bankAccount.fetchBalance()).toBe(100);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const spy = jest.spyOn(lodash, 'random');
    spy
      .mockImplementationOnce(() => startingBalance)
      .mockImplementationOnce(() => 1);

    await bankAccount.synchronizeBalance();
    expect(bankAccount.getBalance()).toBe(startingBalance);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const spy = jest.spyOn(lodash, 'random');
    spy
      .mockImplementationOnce(() => startingBalance)
      .mockImplementationOnce(() => 0);

    expect(await bankAccount.fetchBalance()).toBeNull();
  });
});
