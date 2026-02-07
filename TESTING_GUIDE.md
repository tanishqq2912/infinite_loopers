# 🧪 OceanLink Testing Guide

## Overview

This guide covers testing strategies for OceanLink, including unit tests, integration tests, and end-to-end testing.

---

## 🎯 Testing Philosophy

- **Write tests for critical paths**
- **Test user-facing features**
- **Mock external dependencies**
- **Keep tests fast and reliable**
- **Aim for 80%+ coverage**

---

## 🛠️ Testing Stack

### Frontend
- **Vitest** - Fast unit test runner
- **React Testing Library** - Component testing
- **@testing-library/jest-dom** - DOM matchers
- **MSW** - API mocking

### Backend
- **Jest** - Test framework
- **Supertest** - HTTP assertions
- **MongoDB Memory Server** - In-memory database
- **Faker** - Test data generation

---

## 🚀 Running Tests

### Frontend Tests

```bash
cd frontend

# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run in watch mode
npm run test:watch

# Run specific test file
npm test ChatBot.test.jsx
```

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test suite
npm test auth.test.js
```

---

## 📝 Writing Tests

### Frontend Component Test

```javascript
// ChatBot.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import ChatBot from './ChatBot';

describe('ChatBot', () => {
  it('opens when button is clicked', () => {
    render(<ChatBot />);
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(screen.getByText(/AI Assistant/i)).toBeInTheDocument();
  });

  it('detects endangered species', async () => {
    render(<ChatBot />);
    
    const input = screen.getByPlaceholderText(/Ask about/i);
    fireEvent.change(input, { target: { value: 'bluefin tuna' } });
    
    const sendButton = screen.getByRole('button', { name: /send/i });
    fireEvent.click(sendButton);
    
    expect(await screen.findByText(/WARNING/i)).toBeInTheDocument();
  });
});
```

### Backend API Test

```javascript
// listings.test.js
const request = require('supertest');
const app = require('../server');

describe('Listings API', () => {
  let token;

  beforeEach(async () => {
    // Register and login to get token
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test Fisher',
        email: 'fisher@test.com',
        password: 'password123',
        role: 'fisher'
      });
    
    token = res.body.token;
  });

  it('creates a new listing', async () => {
    const res = await request(app)
      .post('/api/listings')
      .set('Authorization', `Bearer ${token}`)
      .send({
        species: 'Tuna',
        quantity: 50,
        price: 800,
        description: 'Fresh catch'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.species).toBe('Tuna');
  });
});
```

---

## 🎭 Test Categories

### 1. Unit Tests
Test individual functions and components in isolation.

```javascript
// helpers.test.js
import { isEndangeredSpecies } from './helpers';

describe('isEndangeredSpecies', () => {
  it('detects endangered species', () => {
    expect(isEndangeredSpecies('bluefin tuna')).toBe(true);
    expect(isEndangeredSpecies('salmon')).toBe(false);
  });
});
```

### 2. Integration Tests
Test how components work together.

```javascript
// Marketplace.test.jsx
describe('Marketplace Integration', () => {
  it('creates and displays listing', async () => {
    render(<Marketplace />);
    
    // Create listing
    fireEvent.click(screen.getByText(/New Listing/i));
    // Fill form...
    // Submit...
    
    // Verify listing appears
    expect(await screen.findByText(/Tuna/i)).toBeInTheDocument();
  });
});
```

### 3. E2E Tests (Future)
Test complete user workflows with Cypress or Playwright.

---

## 📊 Coverage Goals

### Minimum Coverage
- **Statements**: 80%
- **Branches**: 75%
- **Functions**: 80%
- **Lines**: 80%

### Priority Areas
1. Authentication logic
2. Endangered species detection
3. Payment/purchase flow
4. Points calculation
5. Map interactions

---

## 🔍 Testing Checklist

### Before Committing
- [ ] All tests pass
- [ ] No console errors
- [ ] Coverage meets minimum
- [ ] New features have tests
- [ ] Edge cases covered

### Critical Paths to Test
- [ ] User registration/login
- [ ] Create listing (fisher)
- [ ] Purchase listing (buyer)
- [ ] Report garbage
- [ ] Mark as cleaned (official)
- [ ] Chatbot queries
- [ ] Endangered species detection
- [ ] Points calculation

---

## 🐛 Debugging Tests

### Common Issues

**Test timeout:**
```javascript
// Increase timeout
it('slow test', async () => {
  // ...
}, 10000); // 10 seconds
```

**Async issues:**
```javascript
// Use waitFor
import { waitFor } from '@testing-library/react';

await waitFor(() => {
  expect(screen.getByText(/loaded/i)).toBeInTheDocument();
});
```

**Mock not working:**
```javascript
// Clear mocks between tests
afterEach(() => {
  jest.clearAllMocks();
});
```

---

## 🎯 Best Practices

1. **Test behavior, not implementation**
2. **Use descriptive test names**
3. **Keep tests independent**
4. **Mock external dependencies**
5. **Test edge cases**
6. **Avoid testing implementation details**
7. **Use data-testid sparingly**
8. **Clean up after tests**

---

## 📚 Resources

- [Vitest Documentation](https://vitest.dev)
- [React Testing Library](https://testing-library.com/react)
- [Jest Documentation](https://jestjs.io)
- [Supertest Guide](https://github.com/visionmedia/supertest)

---

## 🚀 CI/CD Integration

Tests run automatically on:
- Every commit (pre-commit hook)
- Pull requests (GitHub Actions)
- Before deployment

See `.github/workflows/ci.yml` for configuration.

---

*Happy Testing! 🧪*
