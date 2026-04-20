# 📧 Email Service Setup Guide

## **Issue: Email Service Not Working**

The email configuration had hardcoded credentials with special characters that weren't properly escaped.

---

## **✅ Solution: Use Environment Variables**

### **Step 1: Generate Gmail App Password**

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable **2-Step Verification** if not already done
3. Go to **App Passwords** (appears after 2FA is enabled)
4. Select "Mail" and "Windows Computer"
5. Google will generate a **16-character password** like: `abcd efgh ijkl mnop`
6. Copy this password (remove spaces)

### **Step 2: Set Environment Variables (Windows PowerShell)**

```powershell
# Run these commands in PowerShell BEFORE starting the backend

# Option A: For current session only
$env:MAIL_USERNAME = "your-email@gmail.com"
$env:MAIL_PASSWORD = "your-app-password-16-chars-no-spaces"

# Then start backend
cd d:\macro_project\onboarding-platform\backend
mvn spring-boot:run
```

### **Step 3: Permanent Setup (Recommended)**

Create a file: `d:\macro_project\.env.local`

```bash
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-16-char-app-password
```

Then set system environment variables via Windows Settings:
1. **Settings** → **System** → **About** → **Advanced system settings**
2. **Environment Variables** → **New** (User variables)
3. Add:
   - `MAIL_USERNAME` = your gmail
   - `MAIL_PASSWORD` = your app password
4. Restart IDE/terminal

---

## **🔍 Test Email Service**

```bash
# After fixing credentials, you should see in logs:
2026-04-20T12:00:00  INFO  📧 Email sent to user@example.com: 🎉 Welcome to NexaWorks

# If still failing, check logs:
2026-04-20T12:00:00  ERROR ❌ Failed to send email: Authentication failed
# → App password is wrong, regenerate
```

---

## **🛠️ What Was Fixed**

### **Backend (application.properties)**
```java
// BEFORE (hardcoded, insecure):
spring.mail.username=24io10am9@mitsgwl.ac.in
spring.mail.password=#Amit$951@

// AFTER (using environment variables):
spring.mail.username=${MAIL_USERNAME:sharma964aman@gmail.com}
spring.mail.password=${MAIL_PASSWORD:your-app-password-here}
```

**Benefits:**
✅ No hardcoded credentials in source code  
✅ Easy to change without recompile  
✅ Works in production with CI/CD  
✅ Special characters handled correctly  

### **Frontend (Logout Redirect)**
```javascript
// BEFORE: Logout just cleared storage, didn't redirect
const logout = () => {
  localStorage.clear();
  setUser(null);
  toast.success('Logged out successfully');
};

// AFTER: Redirect to new landing page after logout
const logout = () => {
  localStorage.clear();
  setUser(null);
  toast.success('Logged out successfully');
  window.location.href = '/landing';  // ← Redirects to new landing page
};
```

---

## **📨 Emails That Will Now Work**

### **1. Welcome Email (On Registration)**
- Sent automatically when employee joins
- Contains: Name, Employee Code, Department, Joining Date
- Includes first-week checklist
- Link to dashboard

### **2. High-Risk Alert (Auto-Triggered)**
- Sent to HR team when employee shows attrition risk
- Risk score with reasons
- Recommended actions
- Direct links to HR dashboard

### **3. Document Reminders**
- Automatically remind employees to upload missing docs
- Sent daily until complete
- Includes deadline info

### **4. Low Engagement Alert**
- Sent to managers when team engagement drops
- Suggestions to improve engagement

---

## **🚨 Troubleshooting Email Issues**

| Issue | Solution |
|-------|----------|
| `Authentication failed` | Check app password, regenerate if needed |
| `Connection timeout` | Check internet connection, verify Gmail SMTP settings |
| `Port 587 refused` | Some networks block SMTP. Try port 465 instead |
| `Email sent but not received` | Check spam folder, verify recipient email |
| `No logs about email` | Check `logging.level.org.springframework.mail=DEBUG` in properties |

---

## **Quick Checklist**

- [ ] Generate Gmail App Password (16 chars)
- [ ] Set `MAIL_USERNAME` environment variable
- [ ] Set `MAIL_PASSWORD` environment variable
- [ ] Restart backend with `mvn spring-boot:run`
- [ ] Test: Create new employee account
- [ ] Check welcome email in inbox (or spam)
- [ ] Verify logout redirects to `/landing` page
- [ ] Test high-risk alert by triggering attrition prediction

---

## **Security Notes**

⚠️ **NEVER commit credentials to Git!**  
⚠️ **NEVER share app passwords publicly!**  
⚠️ **Regenerate app password if accidentally exposed!**  

The new setup uses environment variables which is the industry standard for handling sensitive data.

