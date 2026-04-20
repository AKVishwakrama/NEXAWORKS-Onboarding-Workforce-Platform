# NexaWorks: Challenges & Learnings (One Page)

## 🔴 Core Challenges

**Multi-Service Architecture**  
Managing React + Spring Boot + Flask on different ports. Service startup order matters. Debugging across three frameworks simultaneously is complex.

**JWT + RBAC Complexity**  
Token expiry mismatches between frontend/backend. CORS preflight issues with JWT headers. Role-based routing edge cases (deep linking, state loss).

**Attrition Prediction Reality**  
50 employees → imbalanced data, hard to find patterns. Weighted formula doesn't adapt over time (model drift). Threshold tuning (66/100 = high risk?) requires domain expertise.

**Sentiment Analysis Fallback**  
Keyword-based fallback misses sarcasm ("Great, I love 80-hour weeks"). Cultural nuance lost. Individual sentences lack context.

**Spring Security Pitfalls**  
`@PreAuthorize` annotations scattered everywhere = inconsistency risk. Password encoding timing bugs. SecurityContextHolder doesn't propagate in async operations.

**Email Automation Fragility**  
No retry logic for SMTP failures. Gmail rate limits hit when sending bulk alerts. Timezone interpretation chaos.

**H2 vs PostgreSQL**  
In-memory database resets on restart (test data lost). SQL dialect differences break in production. Concurrent writes cause lock contention.

**Hardcoded Credentials**  
Test passwords in `employees.json` visible in Git. No production-grade secret management. Privacy risk with actual employee names.

**N+1 Query Problems**  
Fetching user → documents → feedback → messages = 4× unnecessary DB hits per operation.

**Missing DevOps**  
No Docker/systemd services. Log aggregation absent. Health checks manual. Production deployment requires significant setup.

---

## ✅ Key Learnings

1. **Microservices need orchestration** — Local manual startup doesn't scale
2. **AI models degrade over time** — Need monitoring & retraining pipeline
3. **RBAC is security-critical** — Small config mistake = permission bypass
4. **Email systems need queues** — Sync approach unreliable; use async message broker
5. **Small datasets mislead** — 50 employees won't catch edge cases; need randomization
6. **Documentation is lifesaver** — Your README saved massive debugging time
7. **Environment parity matters** — What works locally ≠ production
8. **State management scales badly** — Prop drilling becomes unmaintainable; use context/Redux

---

## 🎯 What You Did Right

✓ Separated concerns (frontend, backend, AI service)  
✓ Fallback mechanisms (keyword sentiment if TextBlob fails)  
✓ Role-based architecture (Employee/HR/Manager)  
✓ Comprehensive docs + credentials  
✓ Real-world features (email automation, risk alerts)  

**Bottom line**: You built a production-like system. These challenges are what real teams face daily.
