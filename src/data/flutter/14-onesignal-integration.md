## 1. Create a OneSignal account

- Create an app in the OneSignal dashboard.
- Select Android and iOS platforms.
- Get the OneSignal App ID.

## 2. Configure Firebase and Apple Push Notifications

### For Android – Firebase (FCM)

- Create a project in Firebase Console.
- Add your Android app using the Android package name.
- Download `google-services.json` and add it to the Android app's configuration.
- Enable Firebase Cloud Messaging (FCM).
- Get the Firebase service account credentials and configure them in OneSignal under Android push settings.

**What does this mean?**

Firebase Cloud Messaging (FCM) is the service that delivers push notifications to Android devices. OneSignal uses FCM to deliver notifications.

### For iOS – APNs

- Configure Apple Push Notification service (APNs) in your Apple Developer account.
- Create an APNs authentication key.
- Upload the APNs key to OneSignal.

## 3. Install OneSignal Flutter SDK

Run:

```bash
flutter pub add onesignal_flutter
```

## 4. Initialize OneSignal

Add the initialization code in `main.dart`.

```dart
import 'package:flutter/material.dart';
import 'package:onesignal_flutter/onesignal_flutter.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  OneSignal.initialize("YOUR_ONESIGNAL_APP_ID");

  runApp(const MyApp());
}
```

## 5. Request Notification Permission

Ask the user for permission to receive notifications.

```dart
OneSignal.Notifications.requestPermission(true);
```

## 6. Send a Test Notification

- Open the OneSignal dashboard.
- Create a test notification.
- Select the test device.
- Send the notification.
- Check whether it is received on the device.

## 7. Handle Notification Clicks

Add a listener to handle notification clicks.

```dart
OneSignal.Notifications.addClickListener((event) {
  print("Notification clicked");

  print(event.notification.additionalData);
});
```

We can use the notification's additional data to identify which screen to open and navigate the user accordingly.

## Complete Integration Flow to Remember

1. Create OneSignal account and get App ID.
2. Configure Firebase FCM for Android and APNs for iOS.
3. Install OneSignal Flutter SDK.
4. Initialize OneSignal in `main.dart`.
5. Request notification permission.
6. Send and test a notification.
7. Handle notification clicks and navigate to the relevant screen.

## Important Interview Point

- **FCM:** Delivers push notifications on Android.
- **APNs:** Delivers push notifications on iOS.
- **OneSignal:** Provides a platform to manage and send push notifications to both platforms.
- **App ID:** Identifies your OneSignal application.
- **REST API Key:** Used by your backend to send notifications. Never expose it in the Flutter app.
