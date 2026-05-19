import {fireEvent, render, screen, waitFor} from '@testing-library/react'
import '@testing-library/jest-dom'
import BglToWbgl from './BglToWbgl'

jest.mock('metamask-react', () => ({
  useMetaMask: () => ({
    status: 'connected',
    chainId: 3,
    account: '0x0000000000000000000000000000000000000001',
  }),
}))

beforeEach(() => {
  global.fetch = jest.fn(() => Promise.resolve({
    json: () => Promise.resolve({
      status: 'error',
      message: 'Network is likely to be down.',
    }),
  }))
})

afterEach(() => {
  jest.restoreAllMocks()
})

test('shows submit errors when the bridge service rejects BGL deposit creation', async () => {
  render(<BglToWbgl/>)

  fireEvent.click(screen.getByRole('button', {name: /Continue/i}))

  await waitFor(() => {
    expect(screen.getByRole('alert')).toHaveTextContent('Network is likely to be down.')
  })
  expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('/submit/bgl'), expect.objectContaining({
    method: 'POST',
  }))
})
