---
title: "Cómo estructurar tipos reutilizables en Flutter"
description: "Una forma práctica de mantener el modelo de datos de una aplicación Flutter consistente, legible y fácil de evolucionar."
pubDate: 2026-12-17
image: "/images/blog/tips-flutter.webp"
tags:
  - Flutter
  - Dart
  - Arquitectura
---

Cuando una aplicación empieza a crecer, los tipos compartidos suelen quedar dispersos entre pantallas, servicios y repositorios. Esto hace que las validaciones sean distintas y que pequeños cambios de dominio generen errores difíciles de rastrear.

## Empieza por el dominio

Define primero los objetos que representan conceptos reales: una sesión, un usuario, una ubicación o una respuesta remota. El objetivo no es crear archivos por cada clase, sino construir un modelo estable que todas las capas puedan entender.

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

## Haz explícitas las transformaciones

Los métodos `fromJson` y `toJson` deberían pertenecer al modelo. Así, el resto de la aplicación no necesita conocer el formato del backend.

> Un modelo sólido reduce la cantidad de conocimiento sobre infraestructura que se filtra hacia la interfaz.

## Mantén los tipos pequeños

Evita clases enormes con campos opcionales. Divide modelos por responsabilidad y usa tipos sellados o enumeraciones para representar estados cerrados. El compilador puede ayudarte a detectar ramas que quedaron sin cubrir.

Para aplicaciones reales, la mejor arquitectura no es la más complicada: es la que permite cambiar una regla con el menor número posible de archivos.
