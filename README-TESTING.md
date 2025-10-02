# Testing Guide for ApplicaApp

This document provides a comprehensive guide for testing the ApplicaApp application using Vitest.

## Testing Strategy

### 1. Unit Tests

- **Components**: Individual component testing with React Testing Library
- **Hooks**: Custom hooks testing with renderHook
- **Utilities**: Pure functions and validation schemas
- **Providers**: Context providers and state management

### 2. Integration Tests

- **Component Integration**: Multiple components working together
- **Provider Integration**: Context providers interacting
- **Form Workflows**: Multi-step form completion
- **Data Persistence**: IDB operations with components

### 3. End-to-End Tests

- **User Journeys**: Complete user workflows
- **Cross-browser Testing**: Chrome, Firefox, Safari
- **Mobile Testing**: Responsive design validation
- **Performance Testing**: Load times and responsiveness

### 4. Visual Testing

- **Storybook Integration**: Component visual regression
- **Accessibility Testing**: a11y compliance
- **Theme Testing**: Light/dark mode variations

## Test Structure

```
src/
├── test/
│   ├── setup.ts                 # Global test setup
│   ├── utils/
│   │   └── test-utils.tsx       # Custom render functions
│   ├── e2e/                     # End-to-end tests
│   └── integration/             # Integration tests
├── frontend/
│   ├── components/
│   │   └── **/__tests__/        # Component unit tests
│   ├── providers/
│   │   └── __tests__/           # Provider tests
│   ├── hooks/
│   │   └── __tests__/           # Custom hook tests
│   ├── validation/
│   │   └── __tests__/           # Validation schema tests
│   └── idb/
│       └── __tests__/           # Database operation tests
└── stories/                     # Storybook stories (visual tests)
```

## Running Tests

### All Tests

```bash
npm run test:all
```

### Unit Tests Only

```bash
npm run test:unit
```

### Integration Tests

```bash
npm run test:integration
```

### End-to-End Tests

```bash
npm run test:e2e
```

### Storybook Tests

```bash
npm run test:storybook
```

### Watch Mode

```bash
npm run test:watch
```

### Coverage Report

```bash
npm run test:coverage
```

### Test UI

```bash
npm run test:ui
```

## Test Configuration

### Vitest Configuration

- **Environment**: jsdom for React components
- **Coverage**: v8 provider with HTML, JSON, and text reports
- **Projects**: Separate configs for unit, e2e, and storybook tests
- **Setup**: Global test setup with mocks and utilities

### Playwright Configuration

- **Browsers**: Chrome, Firefox, Safari
- **Mobile**: Pixel 5, iPhone 12
- **Base URL**: http://localhost:3000
- **Retries**: 2 on CI, 0 locally

## Writing Tests

### Component Tests

```typescript
import { render, screen } from "@/test/utils/test-utils";
import userEvent from "@testing-library/user-event";
import MyComponent from "./MyComponent";

describe("MyComponent", () => {
  it("should render correctly", () => {
    render(<MyComponent />);
    expect(screen.getByText("Expected Text")).toBeInTheDocument();
  });

  it("should handle user interactions", async () => {
    const user = userEvent.setup();
    render(<MyComponent />);

    await user.click(screen.getByRole("button"));
    expect(screen.getByText("Updated Text")).toBeInTheDocument();
  });
});
```

### Provider Tests

```typescript
import { renderHook, act } from "@testing-library/react";
import { ProfileProvider, useProfile } from "../ProfileProvider";

describe("ProfileProvider", () => {
  it("should provide initial state", () => {
    const wrapper = ({ children }) => (
      <ProfileProvider>{children}</ProfileProvider>
    );

    const { result } = renderHook(() => useProfile(), { wrapper });
    expect(result.current.profile).toEqual(initialState);
  });
});
```

### E2E Tests

```typescript
import { test, expect } from "@playwright/test";

test("should complete profile creation flow", async ({ page }) => {
  await page.goto("/profile");

  await page.fill('[data-testid="firstName"]', "John");
  await page.fill('[data-testid="lastName"]', "Doe");
  await page.click('[data-testid="continue-button"]');

  await expect(page).toHaveURL("/profile/bio");
});
```

## Test Data and Mocks

### Mock Data Factories

```typescript
// src/test/utils/test-utils.tsx
export const mockProfile = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  // ... other fields
};
```

### Common Mocks

- **Next.js Router**: Mocked navigation functions
- **IndexedDB**: Mocked database operations
- **UUID**: Mocked UUID generation
- **PDF Generation**: Mocked html2canvas and jsPDF
- **Browser APIs**: IntersectionObserver, ResizeObserver, etc.

## Best Practices

### 1. Test Organization

- Group related tests in describe blocks
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)

### 2. Component Testing

- Test user interactions, not implementation details
- Use data-testid for reliable element selection
- Test accessibility with screen readers

### 3. Async Testing

- Use waitFor for async operations
- Mock timers for debounced functions
- Handle loading states properly

### 4. Error Handling

- Test error states and edge cases
- Mock external dependencies
- Verify error messages are displayed

### 5. Performance

- Use vi.advanceTimersByTime for timer-based tests
- Mock expensive operations
- Test with realistic data sizes

## Coverage Goals

- **Statements**: > 90%
- **Branches**: > 85%
- **Functions**: > 90%
- **Lines**: > 90%

## CI/CD Integration

### GitHub Actions

```yaml
- name: Run Tests
  run: |
    npm run test:unit
    npm run test:e2e
    npm run test:storybook
```

### Pre-commit Hooks

```json
{
  "husky": {
    "hooks": {
      "pre-commit": "npm run test:unit"
    }
  }
}
```

## Debugging Tests

### Debug Mode

```bash
npm run test:watch -- --reporter=verbose
```

### Test UI

```bash
npm run test:ui
```

### Playwright Debug

```bash
npx playwright test --debug
```

## Common Issues and Solutions

### 1. Async Operations

- Use `waitFor` for DOM updates
- Mock timers for debounced functions
- Handle loading states

### 2. Context Providers

- Wrap components with providers in tests
- Use custom render functions
- Mock provider values when needed

### 3. External Dependencies

- Mock all external APIs
- Use MSW for API mocking
- Mock browser APIs

### 4. E2E Flakiness

- Use data-testid for reliable selectors
- Add proper waits
- Retry failed tests

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/)
- [Storybook Testing](https://storybook.js.org/docs/react/writing-tests/introduction)
