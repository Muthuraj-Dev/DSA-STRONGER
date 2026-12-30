## 1. Null Safety in Dart

Null Safety helps prevent errors caused by accessing or using a value that is `null`.

In Dart, variables are non-nullable by default.

### A. Non-nullable variables

A non-nullable variable cannot store `null`.

```dart
String name = "Muthu";
int age = 26;
```

This is not allowed:

```dart
String name = null; // Error
```

### B. Nullable variables (`?`)

Use `?` when a variable is allowed to contain `null`.

```dart
String? name = null;

name = "Muthu";
```

Difference:

```dart
String name = "Muthu";   // Cannot be null

String? name = null;     // Can be null
```

### C. Null-aware operators

**1. Null-aware access (`?.`)**

Access a property or method only if the value is not null.

```dart
String? name;

print(name?.length);
```

If `name` is null, the result is null instead of throwing a null-access error.

**2. Null-coalescing operator (`??`)**

Provides a default value when the variable is null.

```dart
String? name;

String result = name ?? "Guest";

print(result); // Guest
```

**3. Null-aware assignment (`??=`)**

Assign a value only if the variable is currently null.

```dart
String? name;

name ??= "Guest";

print(name); // Guest
```

**4. Null assertion operator (`!`)**

Tells Dart that you are sure the value is not null.

```dart
String? name = "Muthu";

print(name!.length);
```

If the value is actually null, it throws a runtime error.

Avoid using `!` unless you are certain the value cannot be null.

### D. Checking null before accessing

You can check whether a nullable variable contains a value.

```dart
String? name = "Muthu";

if (name != null) {
  print(name.length);
}
```

Inside this condition, Dart understands that `name` is not null.

---

## 2. Exception Handling

Exception Handling is used to handle errors that occur while a program is running, so the application can respond appropriately.

### A. try and catch

- `try`: Contains code that might throw an exception.
- `catch`: Handles the exception if one occurs.

```dart
void main() {
  try {
    int result = 10 ~/ 0;
    print(result);
  } catch (e) {
    print("Something went wrong: $e");
  }
}
```

### B. on

Use `on` to handle a specific exception type.

```dart
try {
  int age = int.parse("abc");
} on FormatException {
  print("Invalid number format");
}
```

### C. finally

The `finally` block executes whether an exception occurs or not.

```dart
try {
  print("Processing...");
} catch (e) {
  print("Error occurred");
} finally {
  print("Completed");
}
```

It is useful for cleanup operations, such as closing resources.

### D. throw

Use `throw` to manually generate an exception.

```dart
void checkAge(int age) {
  if (age < 18) {
    throw Exception("Age must be 18 or above");
  }

  print("Eligible");
}
```

### E. Custom Exception

You can create your own exception class for specific application errors.

```dart
class InvalidAgeException implements Exception {
  final String message;

  InvalidAgeException(this.message);
}

void checkAge(int age) {
  if (age < 18) {
    throw InvalidAgeException("Invalid age");
  }
}
```

---

## 3. Real Flutter Application Example

Consider fetching user data from an API.

The API might return missing or null fields, or the request itself might fail.

**Handling nullable API data:**

```dart
String? userName = response['name'];

String name = userName ?? "Unknown User";
```

**Handling exceptions:**

```dart
Future<void> fetchUsers() async {
  try {
    // API request
    print("Fetching users...");
  } catch (e) {
    print("Failed to fetch users: $e");
  } finally {
    print("Request completed");
  }
}
```

In real applications:
- Null Safety helps handle missing or optional values.
- Exception Handling helps handle failures during operations such as API requests, parsing and database access.

---

## 4. Important Differences

| Concept | Purpose |
|---|---|
| `String` | Value cannot be null |
| `String?` | Value can be null |
| `?.` | Safely access a nullable value |
| `??` | Provide a fallback value |
| `??=` | Assign only when null |
| `!` | Assert that a value is not null |
| `try-catch` | Handle exceptions |
| `throw` | Generate an exception |
| `finally` | Execute cleanup code |

## 5. Important Points to Remember

1. Dart variables are non-nullable by default.
2. Use `?` when a value can legitimately be null.
3. Prefer `?.` and `??` for safe nullable-value handling.
4. Avoid unnecessary use of `!`.
5. Use `try-catch` to handle exceptions.
6. Use `throw` to generate exceptions when needed.
7. Use `finally` for cleanup operations.
