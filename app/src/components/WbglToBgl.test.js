import {fireEvent, render, screen, waitFor} from '@testing-library/react'
import WbglToBgl from './WbglToBgl'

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
      balance: 100,
      feePercentage: 1,
    }),
  })
})

afterEach(() => {
  jest.clearAllMocks()
})

test('previews bridge fee and estimated BGL before sending WBGL', async () => {
  const {container} = render(<WbglToBgl/>)

  fireEvent.change(container.querySelector('input[name="bglAddress"]'), {
    target: {value: 'bgl1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqq'},
  })
  fireEvent.click(screen.getByRole('button', {name: /continue/i}))

  await waitFor(() => {
    expect(screen.getByText(/The currently available BGL balance is/i)).toBeTruthy()
  })

  fireEvent.change(container.querySelector('input[name="amount"]'), {
    target: {value: '10'},
  })

  expect(screen.getByTestId('fee-preview').textContent).toContain('Bridge fee: 0.1 WBGL')
  expect(screen.getByTestId('fee-preview').textContent).toContain('Estimated BGL sent: 9.9 BGL')
})
