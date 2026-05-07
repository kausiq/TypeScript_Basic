type StringOrNumber = string | number;
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

interface IGetDetails {
  (): string;
}

// Problem 1
type FilterEvenNumbers = (numbers: number[]) => number[];

const filterEvenNumbers: FilterEvenNumbers = (numbers) => {
  return numbers.filter((number) => number % 2 === 0);
};

// Problem 2
type ReverseString = (text: string) => string;

const reverseString: ReverseString = (text) => {
  return text.split("").reverse().join("");
};

// Problem 3
type CheckType = (value: StringOrNumber) => "String" | "Number";

const checkType: CheckType = (value) => {
  return typeof value === "string" ? "String" : "Number";
};

// Problem 4
const getProperty = <T extends object, K extends keyof T>(
  object: T,
  key: K
): T[K] => {
  return object[key];
};

// Problem 5
type ToggleReadStatus = (
  book: Book
) => Book & { isRead: boolean };

const toggleReadStatus: ToggleReadStatus = (book) => {
  return {
    ...book,
    isRead: true,
  };
};

// Problem 6
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails: IGetDetails = () => {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  };
}

// Problem 7

type GetIntersection = (
  firstArray: number[],
  secondArray: number[]
) => number[];

const getIntersection: GetIntersection = (
  firstArray,
  secondArray
) => {
  return firstArray.filter(
    (value, index) =>
      secondArray.includes(value) &&
      firstArray.indexOf(value) === index
  );
};

//Output

console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

console.log(reverseString("typescript"));

console.log(checkType("Hello"));
console.log(checkType(42));

const user = { id: 1, name: "John Doe", age: 21 };

console.log(getProperty(user, "name"));

const myBook: Book = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

console.log(toggleReadStatus(myBook));

const student = new Student("Alice", 20, "A");

console.log(student.getDetails());

console.log(
  getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7])
);