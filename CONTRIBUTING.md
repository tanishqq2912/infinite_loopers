# 🤝 Contributing to OceanLink

Thank you for your interest in contributing to OceanLink! This document provides guidelines for contributing to the project.

## 🌊 Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help create a welcoming environment
- Remember: we're all here to protect our oceans!

## 🚀 Getting Started

### Prerequisites

- Node.js v16+
- MongoDB
- Git
- Code editor (VS Code recommended)

### Setup Development Environment

```bash
# Clone the repository
git clone <repository-url>
cd oceanlink

# Install all dependencies
npm run install:all

# Set up environment variables
cp backend/.env.example backend/.env
# Edit backend/.env with your configuration

# Seed the database
npm run seed

# Start development servers
npm run dev
```

## 📝 Development Workflow

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

### Branch Naming Convention

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Test additions/updates
- `style/` - UI/styling changes

### 2. Make Your Changes

- Write clean, readable code
- Follow existing code style
- Add comments for complex logic
- Update documentation if needed

### 3. Test Your Changes

```bash
# Test backend
cd backend
npm test

# Test frontend
cd frontend
npm test

# Manual testing
npm run dev
```

### 4. Commit Your Changes

```bash
git add .
git commit -m "feat: add endangered species alert sound"
```

#### Commit Message Convention

Format: `type: description`

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting, styling
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance tasks

Examples:
```
feat: add Tamil language support to chatbot
fix: resolve map marker clustering issue
docs: update API documentation
style: improve glassmorphic card design
refactor: optimize database queries
test: add unit tests for auth middleware
chore: update dependencies
```

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub with:
- Clear title and description
- Screenshots/videos if UI changes
- Link to related issues
- Test results

## 🎨 Code Style Guidelines

### JavaScript/React

```javascript
// Use functional components with hooks
import { useState, useEffect } from 'react';

export default function MyComponent() {
  const [state, setState] = useState(null);
  
  useEffect(() => {
    // Effect logic
  }, []);
  
  return (
    <div className="glass-strong">
      {/* Component JSX */}
    </div>
  );
}
```

### CSS/Tailwind

```jsx
// Use Tailwind utility classes
<div className="glass-strong p-6 rounded-2xl hover:bio-glow transition-smooth">
  <h2 className="text-2xl font-bold text-cyan-glow">Title</h2>
</div>

// Custom classes in index.css for reusable styles
.custom-component {
  @apply glass p-4 rounded-lg;
}
```

### Backend/Express

```javascript
// Use async/await with try-catch
router.get('/endpoint', auth, async (req, res, next) => {
  try {
    const data = await Model.find();
    res.json(data);
  } catch (err) {
    next(err); // Pass to error handler
  }
});
```

## 📂 Project Structure

```
oceanlink/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React context
│   │   ├── hooks/        # Custom hooks
│   │   └── utils/        # Helper functions
│   └── package.json
│
├── backend/           # Node.js backend
│   ├── config/          # Configuration
│   ├── middleware/      # Express middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── utils/           # Utilities
│   └── server.js
│
└── docs/              # Documentation
```

## 🧪 Testing Guidelines

### Frontend Tests

```javascript
// Component tests with React Testing Library
import { render, screen } from '@testing-library/react';
import MyComponent from './MyComponent';

test('renders component correctly', () => {
  render(<MyComponent />);
  expect(screen.getByText('Expected Text')).toBeInTheDocument();
});
```

### Backend Tests

```javascript
// API tests with Jest/Supertest
const request = require('supertest');
const app = require('../server');

describe('GET /api/listings', () => {
  it('should return all listings', async () => {
    const res = await request(app).get('/api/listings');
    expect(res.statusCode).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
  });
});
```

## 🐛 Bug Reports

When reporting bugs, include:

1. **Description**: Clear description of the bug
2. **Steps to Reproduce**: Detailed steps
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Screenshots**: If applicable
6. **Environment**: OS, browser, Node version
7. **Console Errors**: Any error messages

## 💡 Feature Requests

When suggesting features:

1. **Use Case**: Why is this needed?
2. **Description**: What should it do?
3. **Mockups**: Visual examples if applicable
4. **Impact**: How does it help SDG 14?
5. **Implementation Ideas**: Technical approach

## 🎯 Priority Areas

We especially welcome contributions in:

- 🌐 **Internationalization**: More language support
- ♿ **Accessibility**: WCAG compliance improvements
- 📱 **Mobile**: React Native app
- 🤖 **AI/ML**: Species identification
- 📊 **Analytics**: Advanced dashboards
- 🔒 **Security**: Penetration testing
- 📚 **Documentation**: Tutorials, guides
- 🧪 **Testing**: Unit and integration tests

## 📋 Pull Request Checklist

Before submitting:

- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No console.log() statements
- [ ] Tests added/updated
- [ ] All tests passing
- [ ] No merge conflicts
- [ ] Screenshots included (if UI changes)

## 🔍 Code Review Process

1. **Automated Checks**: CI/CD runs tests
2. **Peer Review**: At least one approval needed
3. **Maintainer Review**: Final check
4. **Merge**: Squash and merge to main

## 🏆 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in documentation

## 📞 Getting Help

- **Questions**: Open a GitHub Discussion
- **Bugs**: Create an Issue
- **Chat**: Join our Discord (if available)
- **Email**: contact@oceanlink.org (if available)

## 🌟 Good First Issues

Look for issues labeled:
- `good first issue`
- `help wanted`
- `beginner friendly`

## 📚 Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [UN SDG 14](https://sdgs.un.org/goals/goal14)

## 🙏 Thank You!

Every contribution, no matter how small, helps protect our oceans. Together, we can make a difference! 🌊

---

**Questions?** Feel free to ask in GitHub Discussions or open an issue.

**Happy Contributing!** 🚀
