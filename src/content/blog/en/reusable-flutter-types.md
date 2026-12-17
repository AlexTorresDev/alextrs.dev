---
title: "How to structure reusable types in Flutter"
description: "A practical approach to keeping a Flutter application's data model consistent, readable and easy to evolve."
pubDate: 2026-12-17
image: "/images/blog/tips-flutter.webp"
tags:
  - Flutter
  - Dart
  - Architecture
---

When an application grows, shared types often become scattered across screens, services and repositories. That leads to inconsistent validation and small domain changes that create difficult-to-trace errors.

## Start with the domain

First define the objects that represent real concepts: a session, a user, a location or a remote response. The goal is not to create a file for every class, but to build a stable model that every layer can understand.

```dart
sealed class Result<T> {
  const Result();
}

class Success<T> extends Result<T> {
  const Success(this.value);
  final T value;
}

class Failure<T> extends Result<T> {
  const Failure(this.message);
  final String message;
}
```

## Make transformations explicit

The `fromJson` and `toJson` methods should belong to the model. That way, the rest of the application does not need to know the backend response format.

> A solid model reduces how much infrastructure knowledge leaks into the interface.

## Keep types small

Avoid large classes with optional fields. Split models by responsibility and use sealed types or enums to represent closed states. The compiler can help detect branches that have not been covered.

For real applications, the best architecture is not the most complicated one: it is the one that lets you change a rule with the smallest possible number of files.
