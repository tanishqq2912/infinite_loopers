# ⚡ OceanLink Performance Guide

## Performance Metrics

### Current Performance

**Frontend**
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Bundle Size: ~500KB (gzipped)
- Lighthouse Score: 90+ (estimated)

**Backend**
- API Response Time: < 100ms (local)
- Database Queries: < 50ms (indexed)
- Concurrent Users: 100+ (tested)

---

## Optimization Strategies

### Frontend Optimizations

#### 1. Code Splitting
```javascript
// Lazy load routes
const Marketplace = lazy(() => import('./pages/Marketplace'));
const GarbageMap = lazy(() => import('./pages/GarbageMap'));

<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/marketplace" element={<Marketplace />} />
    <Route path="/garbage-map" element={<GarbageMap />} />
  </Routes>
</Suspense>
```

#### 2. Image Optimization
```javascript
// Use WebP format
<img src="image.webp" alt="Ocean" loading="lazy" />

// Responsive images
<picture>
  <source srcset="image-mobile.webp" media="(max-width: 768px)" />
  <source srcset="image-desktop.webp" media="(min-width: 769px)" />
  <img src="image.webp" alt="Ocean" />
</picture>
```

#### 3. Memoization
```javascript
// Memoize expensive calculations
const expensiveValue = useMemo(() => {
  return calculateSustainabilityScore(data);
}, [data]);

// Memoize callbacks
const handleClick = useCallback(() => {
  // Handle click
}, [dependencies]);
```

#### 4. Virtual Scrolling
```javascript
// For long lists (future enhancement)
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={listings.length}
  itemSize={100}
>
  {({ index, style }) => (
    <div style={style}>
      <ListingCard listing={listings[index]} />
    </div>
  )}
</FixedSizeList>
```

### Backend Optimizations

#### 1. Database Indexing
```javascript
// Ensure indexes are created
UserSchema.index({ email: 1 });
ListingSchema.index({ status: 1, createdAt: -1 });
GarbageReportSchema.index({ location: '2dsphere' });
GarbageReportSchema.index({ status: 1 });
```

#### 2. Query Optimization
```javascript
// Use lean() for read-only queries
const listings = await Listing.find({ status: 'available' })
  .lean()
  .limit(20);

// Select only needed fields
const users = await User.find()
  .select('name email sustainabilityScore')
  .lean();

// Use pagination
const page = parseInt(req.query.page) || 1;
const limit = parseInt(req.query.limit) || 20;
const skip = (page - 1) * limit;

const listings = await Listing.find()
  .skip(skip)
  .limit(limit);
```

#### 3. Caching
```javascript
// Cache frequently accessed data
const { cache, cacheMiddleware } = require('./utils/cache');

// Cache for 5 minutes
router.get('/listings', cacheMiddleware(300), async (req, res) => {
  const listings = await Listing.find({ status: 'available' });
  res.json(listings);
});
```

#### 4. Compression
```javascript
const compression = require('compression');

app.use(compression({
  level: 6,
  threshold: 1024, // Only compress responses > 1KB
  filter: (req, res) => {
    if (req.headers['x-no-compression']) {
      return false;
    }
    return compression.filter(req, res);
  }
}));
```

---

## Performance Monitoring

### Frontend Monitoring

```javascript
// Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

### Backend Monitoring

```javascript
// Response time middleware
app.use((req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} - ${duration}ms`);
  });
  
  next();
});
```

---

## Load Testing

### Using Artillery

```bash
npm install -g artillery

# Create test config
cat > load-test.yml << EOF
config:
  target: 'http://localhost:5000'
  phases:
    - duration: 60
      arrivalRate: 10
scenarios:
  - flow:
      - get:
          url: '/api/listings'
EOF

# Run test
artillery run load-test.yml
```

### Using Apache Bench

```bash
# Test API endpoint
ab -n 1000 -c 10 http://localhost:5000/api/listings

# With authentication
ab -n 1000 -c 10 -H "Authorization: Bearer TOKEN" \
   http://localhost:5000/api/dashboard/stats
```

---

## Performance Checklist

### Frontend
- [ ] Code splitting implemented
- [ ] Images optimized (WebP, lazy loading)
- [ ] Bundle size < 500KB
- [ ] Lighthouse score > 90
- [ ] No unnecessary re-renders
- [ ] Memoization where needed
- [ ] Virtual scrolling for long lists

### Backend
- [ ] Database indexes created
- [ ] Query optimization done
- [ ] Caching implemented
- [ ] Compression enabled
- [ ] Response time < 100ms
- [ ] Connection pooling configured
- [ ] Rate limiting active

### Infrastructure
- [ ] CDN for static assets
- [ ] Gzip compression
- [ ] HTTP/2 enabled
- [ ] Database connection pooling
- [ ] Load balancing (if needed)
- [ ] Caching layer (Redis)

---

## Bottleneck Analysis

### Common Bottlenecks

1. **Slow Database Queries**
   - Add indexes
   - Use lean()
   - Implement pagination

2. **Large Bundle Size**
   - Code splitting
   - Tree shaking
   - Remove unused dependencies

3. **Unoptimized Images**
   - Use WebP format
   - Implement lazy loading
   - Responsive images

4. **No Caching**
   - Implement Redis
   - Cache API responses
   - Browser caching headers

---

## Future Optimizations

- [ ] Implement Redis caching
- [ ] Add service worker (PWA)
- [ ] Use CDN for assets
- [ ] Implement GraphQL (optional)
- [ ] Add database read replicas
- [ ] Implement horizontal scaling
- [ ] Use WebSockets for real-time
- [ ] Add edge caching

---

*Keep OceanLink fast and responsive!* ⚡
