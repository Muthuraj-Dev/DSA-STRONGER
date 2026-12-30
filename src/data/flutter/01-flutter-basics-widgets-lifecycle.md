## 1. What is Flutter?

Flutter is an open-source, cross-platform UI framework developed by Google. It allows developers to build Android, iOS, web, and desktop applications using a single codebase with the Dart programming language.

**Key Features:**
- Cross-platform development.
- Single codebase.
- Hot Reload.
- Customizable widgets.
- High-performance UI rendering.

---

## 2. StatelessWidget vs StatefulWidget

### StatelessWidget

A widget that does not maintain mutable state of its own.

- Used for UI based on constructor parameters.
- Cannot use `setState()`.
- Can rebuild when its parent or inherited dependencies change.
- Can display dynamic data received from external state management.

**Example:**

```dart
class WelcomePage extends StatelessWidget {
  const WelcomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return const Text("Welcome");
  }
}
```

### StatefulWidget

A widget that can maintain mutable state through a separate State object.

- Used when local state changes during runtime.
- Uses `setState()` to schedule UI updates.
- Supports lifecycle methods.
- Useful for user interactions, controllers, and animations.

**Example:**

```dart
class CounterPage extends StatefulWidget {
  const CounterPage({super.key});

  @override
  State<CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text("Count: $count"),
        ElevatedButton(
          onPressed: () {
            setState(() {
              count++;
            });
          },
          child: const Text("Increment"),
        ),
      ],
    );
  }
}
```

### Key Differences

| StatelessWidget | StatefulWidget |
|---|---|
| No mutable state of its own | Supports mutable state through a State object |
| Cannot use setState() | Can use setState() in its State class |
| No separate State class | Uses a separate State class |
| Suitable for reusable UI components | Suitable for local state and interactions |
| Can rebuild | Can rebuild |

### Important Interview Questions

**Q. Is StatefulWidget mutable?**

No. Both StatelessWidget and StatefulWidget are immutable. The associated State object can hold mutable data.

**Q. Can a StatelessWidget rebuild?**

Yes. It can rebuild when its parent provides a new configuration or its inherited dependencies change.

---

## 3. Widget Lifecycle in Flutter

The widget lifecycle describes the stages of creation, initialization, updating, and removal of a StatefulWidget and its associated State object.

### Lifecycle Methods

| Method | Purpose |
|---|---|
| `createState()` | Creates the State object |
| `initState()` | Initializes resources and performs initial setup |
| `didChangeDependencies()` | Handles inherited dependency changes |
| `build()` | Describes the widget's UI |
| `didUpdateWidget()` | Handles updated widget configurations |
| `deactivate()` | Called when the State is removed from its current tree location |
| `dispose()` | Releases resources when the State is permanently removed |

### Lifecycle Flow

**Initial creation:**

```text
createState()
     ↓
initState()
     ↓
didChangeDependencies()
     ↓
build()
```

**Local state update:**

```text
setState()
     ↓
build()
```

**Parent widget configuration update:**

```text
didUpdateWidget()
     ↓
build()
```

**Permanent removal:**

```text
deactivate()
     ↓
dispose()
```

### Important Interview Questions

**Q. What is the difference between initState() and build()?**

`initState()` is called once per State object for initialization, whereas `build()` can be called multiple times to describe the UI.

**Q. What is the difference between initState() and didChangeDependencies()?**

`initState()` performs initial setup, whereas `didChangeDependencies()` handles inherited dependencies such as Theme and MediaQuery.

**Q. What is the difference between deactivate() and dispose()?**

`deactivate()` is called when the State is removed from its current location in the widget tree. It may be reinserted. `dispose()` is called when the State is permanently removed.

**Q. When is didUpdateWidget() called?**

When the parent provides a new widget configuration with the same runtime type and key.

**Q. Can initState() be async?**

No. Call a separate asynchronous method from `initState()` instead.

**Q. Why should API calls be avoided inside build()?**

Because `build()` may execute multiple times, resulting in unnecessary API calls.

**Q. What is mounted?**

`mounted` indicates whether a State object is still associated with the widget tree. It is useful before calling `setState()` after an asynchronous operation.

```dart
await fetchData();

if (!mounted) return;

setState(() {
  // Update state
});
```

---

## 4. setState() vs State Management

### setState()

- Built into Flutter.
- Primarily used for local widget state.
- Schedules a rebuild of the associated widget.
- Suitable for simple UI interactions.

### State Management

- Helps organize and share state across widgets.
- Separates business logic from UI.
- Useful for complex application workflows.

### Popular State Management Solutions

- Provider
- Riverpod
- BLoC
- GetX
- MobX

### Key Differences

| setState() | State Management Solutions |
|---|---|
| Primarily manages local state | Can manage shared application state |
| Built into Flutter | Often uses external packages |
| Simple to implement | Supports more complex state flows |
| Suitable for small interactions | Suitable for larger applications |

### Important Interview Questions

**Q. What is setState()?**

`setState()` notifies Flutter that the local state has changed and schedules a rebuild of the associated widget.

**Q. Does setState() rebuild the entire application?**

No. It schedules a rebuild of the associated State object's widget. Descendants may also rebuild as Flutter updates the subtree.

**Q. When should you use external state management?**

When multiple widgets need to share state or when application logic becomes complex.

---

## 5. What is BuildContext?

BuildContext represents the location of a widget in the widget tree. It is an interface implemented by the associated Element.

### Common Uses

- Accessing Theme.
- Navigation using Navigator.
- Accessing MediaQuery.
- Showing SnackBars.
- Accessing inherited widgets.

**Example:**

```dart
final theme = Theme.of(context);

Navigator.of(context).push(
  MaterialPageRoute(
    builder: (context) => const HomePage(),
  ),
);
```

### Important Interview Questions

**Q. Can we use BuildContext inside initState()?**

Yes, but we should not establish inherited widget dependencies inside `initState()`. Use `didChangeDependencies()` for that purpose.

**Q. Can we use BuildContext after an await?**

Yes, provided the context is still mounted.

```dart
await fetchData();

if (!context.mounted) return;

Navigator.of(context).pop();
```

---

## 6. Keys in Flutter

Keys help Flutter identify widgets and preserve their associated state when widgets are updated or reordered.

### Types of Keys

| Key | Purpose |
|---|---|
| ValueKey | Identifies a widget using a value |
| UniqueKey | Provides a unique identity for each new key instance |
| ObjectKey | Identifies a widget using object identity |
| GlobalKey | Identifies a widget globally and can provide access to its State or context |

**Examples:**

```dart
ValueKey('user_1')

UniqueKey()

ObjectKey(user)

final formKey = GlobalKey<FormState>();
```

### Important Interview Questions

**Q. Why are keys used in Flutter?**

Keys help Flutter match widgets with existing Elements and preserve the correct state when the widget tree changes.

**Q. What is the difference between GlobalKey and LocalKey?**

GlobalKey must be unique across the application at a given time, whereas LocalKey must be unique among siblings.

**Q. When should you use ValueKey?**

When widgets in a list need stable identities based on values such as user IDs or product IDs.

---

## 7. Hot Reload vs Hot Restart

| Hot Reload | Hot Restart |
|---|---|
| Preserves current in-memory state | Resets in-memory state |
| Applies code changes quickly | Restarts the application |
| Does not rerun main() | Reruns main() |
| Does not rerun existing initState() methods | Recreates State objects |
| Useful for quick UI changes | Useful for restarting application logic |

### Important Interview Questions

**Q. What is Hot Reload?**

Hot Reload applies code changes to the running application while preserving its current state.

**Q. What is Hot Restart?**

Hot Restart restarts the application and resets its in-memory state.

---

## 8. Widget Tree vs Element Tree vs Render Tree

### Widget Tree

- Describes the UI structure.
- Contains immutable widget configurations.

### Element Tree

- Manages widget instances and their locations.
- Maintains widget identity and associated State objects.
- Connects widgets to the rendering system.

### Render Tree

- Handles layout, painting, and hit testing.
- Determines the size and position of UI elements.

### Key Differences

| Widget Tree | Element Tree | Render Tree |
|---|---|---|
| Describes the UI | Manages widget instances | Handles rendering |
| Contains Widgets | Contains Elements | Contains RenderObjects |
| Immutable configurations | Maintains identity and lifecycle | Handles layout and painting |

### Important Interview Question

**Q. How do the three trees work together?**

The Widget Tree describes the UI, the Element Tree manages widget identity and lifecycle, and the Render Tree handles layout, painting, and hit testing.

---

## 9. Expanded vs Flexible vs SizedBox

### Expanded

- Forces its child to fill its allocated space along the main axis.
- Used inside Row, Column, or Flex.
- Supports the `flex` property.

### Flexible

- Allows its child to use less than its allocated space.
- Uses `FlexFit.loose` by default.
- Supports the `flex` property.

### SizedBox

- Provides specified width and height, subject to parent constraints.
- Used for fixed spacing or constraining a child.

### Key Differences

| Expanded | Flexible | SizedBox |
|---|---|---|
| Fills allocated space | Can use less than allocated space | Provides specified dimensions |
| Uses tight flex constraints | Uses loose flex constraints by default | Constrains width and height |
| Supports flex | Supports flex | Does not support flex |

**Example:**

```dart
Row(
  children: [
    Expanded(
      child: Container(color: Colors.red),
    ),
    Flexible(
      child: Text("Hello"),
    ),
    const SizedBox(width: 16),
  ],
)
```

### Important Interview Questions

**Q. What is the difference between Expanded and Flexible?**

Expanded forces its child to fill the allocated space, whereas Flexible allows its child to occupy less space by default.

**Q. What is the purpose of the flex property?**

The `flex` property determines how available space is distributed among flex children.

**Q. What is SizedBox used for?**

SizedBox provides specified dimensions or spacing between widgets, subject to parent constraints.
