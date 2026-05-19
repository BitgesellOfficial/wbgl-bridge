import {render, screen} from '@testing-library/react'
import '@testing-library/jest-dom'
import App from './App'

jest.mock('metamask-react', () => ({
  useMetaMask: () => ({
    status: 'unavailable',
    chainId: null,
    connect: jest.fn(),
  }),
}))

test('renders bridge tabs and wallet connection guidance', () => {
  render(<App/>)

  expect(screen.getByRole('tab', {name: /BGL to WBGL/i})).toBeInTheDocument()
  expect(screen.getByRole('tab', {name: /WBGL to BGL/i})).toBeInTheDocument()
  expect(screen.getByText(/Please connect wallet/i)).toBeInTheDocument()
  expect(screen.getByText(/Please install Metamask/i)).toBeInTheDocument()
})
