// Uncomment the code below and write your tests
import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('lodash', () => {
  const originalModule = jest.requireActual<typeof import('lodash')>('lodash');

  return {
    ...originalModule,
    throttle: jest.fn((callback) => callback),
  };
});
jest.mock('axios');

describe('throttledGetDataFromApi', () => {
  test('should create instance with provided base url', async () => {
    const baseURL = {
      baseURL: 'https://jsonplaceholder.typicode.com',
    };

    (axios.create as jest.Mock).mockReturnValue({
      get: jest.fn().mockImplementation(() => Promise.resolve({})),
    });

    await throttledGetDataFromApi('test');
    expect(axios.create).toHaveBeenCalledWith(baseURL);
  });

  test('should perform request to correct provided url', async () => {
    const path = 'test';

    (axios.create as jest.Mock).mockReturnThis();
    (axios.get as jest.Mock).mockImplementation(() => {
      return Promise.resolve({});
    });

    await throttledGetDataFromApi(path);
    expect(axios.get).toHaveBeenCalledWith(path);
  });

  test('should return response data', async () => {
    const fakeData = { data: 'test' };

    (axios.create as jest.Mock).mockReturnThis();
    (axios.get as jest.Mock).mockImplementation(() => {
      return Promise.resolve(fakeData);
    });

    expect(await throttledGetDataFromApi('')).toEqual(fakeData.data);
  });
});
