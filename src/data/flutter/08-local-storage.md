## 1. What is Local Storage?

Local storage is used to store application data directly on the user's device.

It allows an application to save data and access it later without making an API request.

**Examples:**

- User preferences
- Authentication tokens
- App settings
- Cached API data
- Offline application data

## 2. Types of Local Storage

Common local storage solutions in Flutter:

| Storage                | Purpose                                      |
| ---------------------- | -------------------------------------------- |
| SharedPreferences      | Simple key-value data                        |
| Flutter Secure Storage | Sensitive data such as authentication tokens |
| SQLite                 | Structured relational data                   |
| Hive CE                | Lightweight local NoSQL database             |

## 3. SharedPreferences

SharedPreferences is used to store simple key-value data locally.

**Supported data types:**

- String
- int
- double
- bool
- List of String

**Save data:**

```dart
final prefs = await SharedPreferences.getInstance();

await prefs.setString('username', 'John');
await prefs.setInt('userId', 101);
await prefs.setBool('isLoggedIn', true);
```

**Read data:**

```dart
final username = prefs.getString('username');
final userId = prefs.getInt('userId');
final isLoggedIn = prefs.getBool('isLoggedIn');
```

If a key does not exist, the getter returns `null`.

**Remove data:**

```dart
await prefs.remove('username');
```

**Clear all data:**

```dart
await prefs.clear();
```

**Important points:**

- Use SharedPreferences for simple app settings and preferences.
- Do not use it to store sensitive information such as passwords or authentication tokens.
- Avoid using it for large datasets.
- The traditional `SharedPreferences.getInstance()` API is still available. Newer APIs include `SharedPreferencesAsync` and `SharedPreferencesWithCache`.

## 4. Flutter Secure Storage

Flutter Secure Storage is used to store sensitive information using platform-specific secure storage mechanisms.

Examples:

- Access tokens
- Refresh tokens
- Sensitive authentication data

**Create an instance:**

```dart
final storage = FlutterSecureStorage();
```

**Save data:**

```dart
await storage.write(
  key: 'accessToken',
  value: 'token123',
);
```

**Read data:**

```dart
final token = await storage.read(
  key: 'accessToken',
);
```

**Delete data:**

```dart
await storage.delete(key: 'accessToken');
```

**Important points:**

- Uses platform-specific secure storage mechanisms.
- Suitable for sensitive information such as authentication tokens.
- Security also depends on platform configuration and application implementation.

## 5. SQLite

SQLite is a relational database used to store structured data locally.

**Features:**

- Stores data in tables.
- Supports SQL queries.
- Supports INSERT, UPDATE, DELETE and SELECT operations.
- Supports relationships between tables.
- Supports transactions.
- Useful for applications that need structured offline data.

**Example use cases:**

- Offline transactions
- Customer records
- Product information
- Order management

In Flutter, the `sqflite` package is commonly used to work with SQLite on Android and iOS.

## 6. Hive CE

Hive CE is a lightweight NoSQL database used for local data storage in Flutter and Dart applications.

**Features:**

- Stores data as key-value pairs.
- Supports custom Dart objects using adapters.
- Provides fast local data access.
- Can work without an internet connection.
- Does not require SQL queries.

**Example use cases:**

- Caching API responses
- Offline application data
- User settings
- Local application records

**Important:** Hive CE (`hive_ce`) is a community-maintained continuation of the original Hive project. Do not confuse the original Hive package with Hive CE.

## 7. SharedPreferences vs Secure Storage vs SQLite vs Hive CE

| Feature         | SharedPreferences | Secure Storage        | SQLite                         | Hive CE                        |
| --------------- | ----------------- | --------------------- | ------------------------------ | ------------------------------ |
| Storage type    | Key-value         | Secure key-value      | Relational database            | NoSQL key-value                |
| Best for        | App settings      | Authentication tokens | Structured data                | Local data and caching         |
| Complex queries | No                | No                    | Yes, SQL                       | No SQL                         |
| Sensitive data  | Not recommended   | Suitable              | Requires additional protection | Requires additional protection |
| Offline support | Yes               | Yes                   | Yes                            | Yes                            |

## 9. Important Points to Remember

- SharedPreferences → Simple app settings and preferences.
- Flutter Secure Storage → Authentication tokens and sensitive data.
- SQLite → Structured relational data and SQL queries.
- Hive CE → Lightweight local NoSQL key-value database.
- Local storage helps applications support offline functionality.
- Local storage does not automatically synchronize with the server.
- Do not store sensitive information in plain-text storage.
- Choose storage based on the application's data structure and security requirements.
