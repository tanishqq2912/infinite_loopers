# 🔒 Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in OceanLink, please report it responsibly:

### How to Report

1. **DO NOT** open a public issue
2. Email: security@oceanlink.org (if available)
3. Or use GitHub Security Advisories
4. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

### Response Time

- **Initial Response**: Within 48 hours
- **Status Update**: Within 7 days
- **Fix Timeline**: Depends on severity

---

## Security Measures

### Authentication & Authorization

✅ **JWT Tokens**
- 7-day expiry
- Secure secret key
- Token verification on protected routes

✅ **Password Security**
- bcrypt hashing (10 rounds)
- No plain text storage
- Minimum 6 characters

✅ **Role-Based Access**
- Fisher, Buyer, Official roles
- Route-level authorization
- Action-level permissions

### Input Validation

✅ **express-validator**
- Email format validation
- Required field checks
- Type validation
- Length restrictions

✅ **Mongoose Validation**
- Schema-level validation
- Type enforcement
- Required fields

### API Security

✅ **Rate Limiting**
- General API: 100 req/15min
- Auth endpoints: 5 req/15min
- Chatbot: 20 req/min

✅ **CORS Protection**
- Configured allowed origins
- Credentials support
- Method restrictions

✅ **Error Handling**
- No stack traces in production
- Sanitized error messages
- Centralized error handler

### Database Security

✅ **MongoDB**
- Connection string in .env
- No SQL injection (Mongoose)
- Geospatial indexing
- Authentication enabled

✅ **Data Validation**
- Schema enforcement
- Type checking
- Required fields

---

## Security Best Practices

### For Developers

1. **Never commit secrets**
   - Use .env files
   - Add .env to .gitignore
   - Use environment variables

2. **Keep dependencies updated**
   ```bash
   npm audit
   npm audit fix
   ```

3. **Use HTTPS in production**
   - SSL/TLS certificates
   - Redirect HTTP to HTTPS
   - Secure cookies

4. **Sanitize user input**
   - Validate all inputs
   - Escape HTML
   - Prevent XSS

5. **Implement CSP headers**
   ```javascript
   app.use(helmet.contentSecurityPolicy({
     directives: {
       defaultSrc: ["'self'"],
       styleSrc: ["'self'", "'unsafe-inline'"]
     }
   }));
   ```

### For Deployment

1. **Environment Variables**
   - Strong JWT_SECRET (32+ chars)
   - Production MongoDB URI
   - Secure API keys

2. **Server Configuration**
   - Enable firewall
   - Disable unnecessary ports
   - Use reverse proxy (Nginx)
   - Enable HTTPS

3. **Monitoring**
   - Error tracking (Sentry)
   - Access logs
   - Failed login attempts
   - Unusual activity

4. **Backups**
   - Regular database backups
   - Encrypted backups
   - Off-site storage
   - Test restore process

---

## Known Security Considerations

### Current Implementation

⚠️ **In-Memory Cache**
- Not suitable for multi-server setup
- Use Redis in production

⚠️ **No 2FA**
- Consider adding for officials
- SMS or authenticator app

⚠️ **Basic Rate Limiting**
- IP-based only
- Consider user-based limits

⚠️ **No Email Verification**
- Email verification recommended
- Prevents fake accounts

### Planned Improvements

- [ ] Two-factor authentication
- [ ] Email verification
- [ ] Redis caching
- [ ] Advanced rate limiting
- [ ] Security headers (Helmet.js)
- [ ] CSRF protection
- [ ] API key authentication
- [ ] Audit logging

---

## Security Checklist

### Before Production

- [ ] Change JWT_SECRET to strong random string
- [ ] Use production MongoDB with auth
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS for production domain
- [ ] Enable rate limiting
- [ ] Add Helmet.js security headers
- [ ] Set secure cookie flags
- [ ] Remove console.log statements
- [ ] Enable error tracking
- [ ] Set up monitoring
- [ ] Configure backups
- [ ] Review all environment variables
- [ ] Test authentication flows
- [ ] Verify authorization checks
- [ ] Scan for vulnerabilities

### Regular Maintenance

- [ ] Update dependencies monthly
- [ ] Review access logs weekly
- [ ] Monitor error rates
- [ ] Check for security advisories
- [ ] Rotate secrets quarterly
- [ ] Test backup restoration
- [ ] Review user permissions
- [ ] Audit API usage

---

## Vulnerability Disclosure

### Severity Levels

**Critical** - Immediate action required
- Authentication bypass
- SQL injection
- Remote code execution

**High** - Fix within 7 days
- XSS vulnerabilities
- CSRF attacks
- Data exposure

**Medium** - Fix within 30 days
- Information disclosure
- Weak encryption
- Missing security headers

**Low** - Fix when possible
- Minor information leaks
- Non-critical misconfigurations

---

## Security Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [Express Security](https://expressjs.com/en/advanced/best-practice-security.html)
- [MongoDB Security](https://docs.mongodb.com/manual/security/)

---

## Contact

For security concerns:
- Email: security@oceanlink.org
- GitHub: Security Advisories
- Response time: 48 hours

---

**Thank you for helping keep OceanLink secure!** 🔒

*Last Updated: February 7, 2026*
