import {fireEvent, render, screen, waitFor} from '@testing-library/react'
import WbglToBgl from './WbglToBgl'
import {sendWbgl} from '../utils/wallet'

const mockEthereumRequest = jest.fn()

jest.mock('metamask-react', () => ({
  useMetaMask: () => ({
    status: 'connected',
    chainId: 3,
    account: '0x1111111111111111111111111111111111111111',
    ethereum: {
      request: mockEthereumRequest,
    },
  }),
}))

jest.mock('../utils/wallet', () => ({
  sendWbgl: jest.fn(),
  useWbglBalance: () => '20',
}))

beforeEach(() => {
  mockEthereumRequest.mockResolvedValue('0xsigned-message')
  global.fetch = jest.fn().mockResolvedValue({
    json: async () => ({
      status: 'ok',
      address: '0x2222222222222222222222222222222222222222',
      balance: 5,
      feePercentage: 1,
    }),
  })
})

afterEach(() => {
  jest.clearAllMocks()
})

test('blocks WBGL sends that exceed the bridge BGL reserve', async () => {
  const {container} = render(<WbglToBgl/>)

  fireEvent.change(container.querySelector('input[name="bglAddress"]'), {
    target: {value: 'bgl1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqq'},
  })
  fireEvent.click(screen.getByRole('button', {name: /continue/i}))

  await waitFor(() => {
    expect(screen.getByText(/The currently available BGL balance is/i)).toBeTruthy()
  })

  fireEvent.change(container.querySelector('input[name="amount"]'), {
    target: {value: '6'},
  })
  fireEvent.click(screen.getByRole('button', {name: /send wbgl/i}))

  expect(await screen.findByText('The bridge currently has 5 BGL available.')).toBeTruthy()
  expect(sendWbgl).not.toHaveBeenCalled()
})
