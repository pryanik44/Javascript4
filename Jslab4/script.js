/**
 * Класс, который представляет предмет в инвентаре.
 */
class Item {
    /**
     * Создает предмет.
     * @param {string} name Название предмета.
     * @param {number} weight Вес предмета.
     * @param {string} rarity Редкость предмета.
     */
    constructor(name, weight, rarity) {
        this.name = name;
        this.weight = weight;
        this.rarity = rarity;
    }

    /**
     * Возвращает информацию о предмете.
     * @returns {string} Информация о предмете.
     */
    getInfo() {
        return `Name: ${this.name}, Weight: ${this.weight}, Rarity: ${this.rarity}`;
    }

    /**
     * Изменяет вес предмета.
     * @param {number} newWeight Новый вес предмета.
     * @returns {void}
     */
    setWeight(newWeight) {
        this.weight = newWeight;
    }
}

/**
 * Класс, который представляет оружие.
 */
class Weapon extends Item {
    /**
     * Создает оружие.
     * @param {string} name Название оружия.
     * @param {number} weight Вес оружия.
     * @param {string} rarity Редкость оружия.
     * @param {number} damage Урон оружия.
     * @param {number} durability Прочность оружия.
     */
    constructor(name, weight, rarity, damage, durability) {
        super(name, weight, rarity);
        this.damage = damage;
        this.durability = durability;
    }

    /**
     * Использует оружие и уменьшает прочность на 10.
     * @returns {void}
     */
    use() {
        if (this.durability > 0) {
            this.durability -= 10;
        }

        if (this.durability < 0) {
            this.durability = 0;
        }
    }

    /**
     * Восстанавливает прочность оружия до 100.
     * @returns {void}
     */
    repair() {
        this.durability = 100;
    }
}

console.log("Классы:");

const sword = new Item("Steel Sword", 3.5, "rare");
console.log(sword.getInfo());
sword.setWeight(4.0);
console.log(sword.getInfo());

const bow = new Weapon("Longbow", 2.0, "uncommon", 15, 100);
console.log(bow.getInfo());
console.log("Damage:", bow.damage);
console.log("Durability:", bow.durability);
bow.use();
console.log("Durability after use:", bow.durability);
bow.repair();
console.log("Durability after repair:", bow.durability);

console.log("Optional chaining:");
console.log(bow?.name);
console.log(bow?.owner?.name);

/**
 * Функция-конструктор для создания предмета.
 * @param {string} name Название предмета.
 * @param {number} weight Вес предмета.
 * @param {string} rarity Редкость предмета.
 */
function ItemConstructor(name, weight, rarity) {
    this.name = name;
    this.weight = weight;
    this.rarity = rarity;
}

/**
 * Возвращает информацию о предмете.
 * @returns {string} Информация о предмете.
 */
ItemConstructor.prototype.getInfo = function () {
    return `Name: ${this.name}, Weight: ${this.weight}, Rarity: ${this.rarity}`;
};

/**
 * Изменяет вес предмета.
 * @param {number} newWeight Новый вес предмета.
 * @returns {void}
 */
ItemConstructor.prototype.setWeight = function (newWeight) {
    this.weight = newWeight;
};

/**
 * Функция-конструктор для создания оружия.
 * @param {string} name Название оружия.
 * @param {number} weight Вес оружия.
 * @param {string} rarity Редкость оружия.
 * @param {number} damage Урон оружия.
 * @param {number} durability Прочность оружия.
 */
function WeaponConstructor(name, weight, rarity, damage, durability) {
    ItemConstructor.call(this, name, weight, rarity);
    this.damage = damage;
    this.durability = durability;
}

WeaponConstructor.prototype = Object.create(ItemConstructor.prototype);
WeaponConstructor.prototype.constructor = WeaponConstructor;

/**
 * Использует оружие и уменьшает прочность на 10.
 * @returns {void}
 */
WeaponConstructor.prototype.use = function () {
    if (this.durability > 0) {
        this.durability -= 10;
    }

    if (this.durability < 0) {
        this.durability = 0;
    }
};

/**
 * Восстанавливает прочность оружия до 100.
 * @returns {void}
 */
WeaponConstructor.prototype.repair = function () {
    this.durability = 100;
};

console.log("Функции-конструкторы:");

const shield = new ItemConstructor("Wooden Shield", 5.0, "common");
console.log(shield.getInfo());
shield.setWeight(4.5);
console.log(shield.getInfo());

const axe = new WeaponConstructor("Battle Axe", 6.0, "legendary", 30, 80);
console.log(axe.getInfo());
console.log("Damage:", axe.damage);
console.log("Durability:", axe.durability);
axe.use();
console.log("Durability after use:", axe.durability);
axe.repair();
console.log("Durability after repair:", axe.durability);

console.log("Optional chaining:");
console.log(axe?.name);
console.log(axe?.owner?.name);