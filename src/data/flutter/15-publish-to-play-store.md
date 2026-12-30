## 1. Prepare the Flutter App

- Complete development and testing.
- Update the app name, package name, app icon and version.
- Check permissions and remove unnecessary permissions.
- Make sure the app works properly on different Android devices.

## 2. Configure App Signing

- Create an upload keystore to sign the Android app.
- Configure the keystore details in the Android project.
- Keep the keystore and passwords safe.

**What is App Signing?**

App signing verifies the app's identity and ensures future updates come from the same developer.

## 3. Update App Version

Open `pubspec.yaml` and update the version.

```yaml
version: 1.0.0+1
```

- `1.0.0` = App version.
- `1` = Build number.

For the next release, increase the build number.

## 4. Generate Release Build

Run this command in the Flutter project:

```bash
flutter build appbundle --release
```

This generates an Android App Bundle (`.aab`) file.

**Location:**

```text
build/app/outputs/bundle/release/app-release.aab
```

**What is AAB?**

AAB (Android App Bundle) is the release format uploaded to Google Play Console. Google Play generates optimized APKs for different devices.

## 5. Create a Google Play Console Account

- Open Google Play Console.
- Register as a developer.
- Complete the developer account verification.
- Pay the required one-time registration fee.
- Create a new app and provide the app name, default language and app type.

## 6. Upload the App

- Open your app in Google Play Console.
- Go to the testing or production release section.
- Create a new release.
- Upload the generated `.aab` file.
- Add release notes describing the changes.

## 7. Complete Store Listing

Provide the required app information:

- App name and short description.
- Full app description.
- App icon.
- Screenshots.
- Feature graphic.
- Category and contact details.

## 8. Complete App Content and Policy Details

Fill in the required declarations:

- Privacy policy URL.
- Data safety form.
- Ads declaration.
- App access instructions, if login is required.
- Content rating questionnaire.
- Target audience details.
- Any other required policy declarations.

## 9. Test the App

- Use Internal Testing to test the release with selected testers.
- Verify login, navigation, API calls, payments and notifications.
- Fix any issues before production release.

## 10. Submit for Review and Publish

- Check that all required sections are completed.
- Submit the production release for Google Play review.
- Once approved, the app becomes available on the Play Store according to the selected publishing settings.

## Complete Publishing Flow to Remember

1. Prepare and test the Flutter app.
2. Configure app signing.
3. Update app version and build number.
4. Generate the `.aab` file.
5. Create a Google Play Console account and app.
6. Upload the `.aab` file.
7. Complete the store listing.
8. Complete policy declarations.
9. Test the release.
10. Submit for review and publish.

## Important Interview Points

- **APK:** Installable Android application package.
- **AAB:** Android App Bundle, the preferred format for Google Play publishing.
- **Keystore:** Contains the signing key used to sign the app.
- **App Signing:** Ensures app identity and secure updates.
- **Version Code:** Internal build number; must increase for each release.
- **Version Name:** User-visible app version, such as 1.0.0.
- **Play Console:** Platform used to manage, test and publish Android apps.
