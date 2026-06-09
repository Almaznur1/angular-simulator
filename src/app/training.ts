export {};

// 3. Создать функцию, которая принимает 2 числа и возвращает их сумму. Полностью типизировать параметры, значение, возвращаемое функцией.

function summ(a: number, b: number): number {
  return a + b;
}

// 4. Создать переменную status, которая может быть только: "loading", "success", "error".

let status: "loading" | "success" | "error";

// 5. Создать переменную textFormat, которая может быть только: 'uppercase', 'lowercase', 'capitalize'".

let textFormat: "uppercase" | "lowercase" | "capitalize";

// 6. Создать интерфейс, который описывает юзера. Поля на ваш выбор. Одно поле должно быть опциональным.

interface IUser {
  name: string;
  surname: string;
  age: number;
  country?: "Russia" | "Kazakhstan" | "Belarus";
  tgId: number;
  employed: boolean;
}

// 7. Создать интерфейс, который расширяется интерфейсом User с задания №6 и имеет свои дополнительные поля

interface IAdmin extends IUser {
  permissions: string[];
}

// 8. Создать функцию, которая принимает строку и вариант,  как именно форматировать строку (задание №5) и на основе этого возвращает форматированную строку.

function formatText(text: string, textFormat: "uppercase" | "lowercase" | "capitalize"): string {
  if (textFormat === "uppercase") return text.toUpperCase();
  if (textFormat === "lowercase") return text.toLowerCase();
  return text[0].toUpperCase() + text.slice(1);
}

// 9. Создать функцию, которая принимает строку и символ, возвращает строку без переданного символа.  (есть специальные методы для этого, гуглим)

function deleteSymbol(text: string, symbol: string): string {
  return text.replaceAll(symbol, "");
}

// 10. Создать массив объектов на основе интерфейса с задания №6. Отфильтровать его по одному из параметров

const users: IUser[] = [
  { name: "Алексей", surname: "Иванов", age: 25, country: "Russia", tgId: 123, employed: true },
  { name: "Дмитрий", surname: "Петров", age: 30, tgId: 456, employed: false },
  { name: "Айдар",   surname: "Сейтов", age: 22, country: "Kazakhstan", tgId: 789, employed: true },
  { name: "Сергей",  surname: "Козлов", age: 28, country: "Belarus", tgId: 321, employed: false },
];

const employedUsers = users.filter(user => user.employed === true);
