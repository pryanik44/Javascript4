# Лабораторная работа №4

## Тема

Продвинутые объекты в JavaScript.

## Цель работы

Изучить классы, объекты, методы, наследование, функции-конструкторы и опциональную цепочку в JavaScript.

## Описание работы

В работе было создано консольное приложение для системы инвентаря.

В файле `script.js` были реализованы:

- класс `Item`;
- класс `Weapon`;
- функция-конструктор `ItemConstructor`;
- функция-конструктор `WeaponConstructor`.

## Класс Item

Класс `Item` описывает предмет инвентаря.

Поля:

- `name`;
- `weight`;
- `rarity`.

Методы:

- `getInfo()` — возвращает информацию о предмете;
- `setWeight(newWeight)` — изменяет вес предмета.

Пример:

```javascript
const sword = new Item("Steel Sword", 3.5, "rare");

console.log(sword.getInfo());

sword.setWeight(4.0);
```

## Класс Weapon

Класс `Weapon` наследуется от `Item`.

Дополнительные поля:

- `damage`;
- `durability`.

Методы:

- `use()` — уменьшает прочность на 10;
- `repair()` — восстанавливает прочность до 100.

Пример:

```javascript
const bow = new Weapon("Longbow", 2.0, "uncommon", 15, 100);

bow.use();

console.log(bow.durability);

bow.repair();
```

## Опциональная цепочка

В работе используется опциональная цепочка `?.`.

Пример:

```javascript
console.log(bow?.name);

console.log(bow?.owner?.name);
```

Если свойства нет, возвращается `undefined`.

## Функции-конструкторы

Классы были переписаны через функции-конструкторы:

```javascript
function ItemConstructor(name, weight, rarity)
```

```javascript
function WeaponConstructor(name, weight, rarity, damage, durability)
```

Наследование реализовано через:

```javascript
WeaponConstructor.prototype = Object.create(ItemConstructor.prototype);
```

## Тестирование

Были созданы объекты:

```javascript
const sword = new Item("Steel Sword", 3.5, "rare");

const bow = new Weapon("Longbow", 2.0, "uncommon", 15, 100);
```

Проверены методы:

- `getInfo()`;
- `setWeight()`;
- `use()`;
- `repair()`.

Результаты выводятся через `console.log()`.

## Контрольные вопросы

### 1. Какое значение имеет this в методах класса?

`this` указывает на объект, который вызывает метод.

Пример:

```javascript
this.name
```

### 2. Как работает модификатор доступа # в JavaScript?

Символ `#` создает приватное поле.

Пример:

```javascript
#health
```

К такому полю нельзя обратиться вне класса.

### 3. В чем разница между классами и функциями-конструкторами?

Классы — современный способ создания объектов.

Функции-конструкторы — более старый способ через `prototype`.

## Вывод

В ходе работы были изучены классы, наследование, методы, функции-конструкторы и опциональная цепочка в JavaScript.