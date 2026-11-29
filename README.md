# Tickets Project

פרויקט לניהול קריאות שירות, שמורכב משרת ב־C# וקליינט ב־React.

## איך מפעילים?

### 1. הורדת הפרויקט
- נכנסים ל־GitHub.
- לוחצים על Code ואז Download ZIP.
- מחלצים את הקובץ למחשב.

### 2. הפעלת השרת
- נכנסים לתיקיית `server`.
- פותחים את `Tickets.sln` ב־Visual Studio.
- פותחים את Package Manager Console דרך:

  `Tools → NuGet Package Manager → Package Manager Console`

- בשדה `Default project` בוחרים `Tickets`.
- מריצים את הפקודה:

```powershell
Update-Database
```

הפקודה יוצרת את מסד הנתונים ואת הטבלאות לפי ה־Migrations.

אחרי שהפקודה מסתיימת, מריצים את השרת עם F5.

### 3. הפעלת הקליינט
- נכנסים לתיקיית `client`.
- פותחים אותה ב־VS Code.
- פותחים Terminal ומריצים:

```bash
npm install
```

אחרי שההתקנה מסתיימת מריצים:

```bash
npm run dev
```

פותחים בדפדפן את הכתובת שמופיעה בטרמינל.

## הערות
- צריך Node.js בגרסה 24.
- צריך SQL Server LocalDB מותקן.
- צריך להפעיל גם את השרת וגם את הקליינט.
- את `Update-Database` ואת `npm install` מריצים בהתקנה הראשונה במחשב.
- בהרצות הבאות מספיק להפעיל את השרת ולהריץ `npm run dev` בקליינט.
