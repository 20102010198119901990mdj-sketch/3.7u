let obj = {
    name: "Edison",
    age: 20
}

console.log(obj);
console.log(obj.name);

class Person{
    name
    age
    // приватные поля
    #password
    static retirementAge = 65;

    constructor(name, age){
        this.name = name
        this.age = age
        this.#password = this.#checkPassword(password);
    }

    print(){
        console.log(`username: ${this.name}, age: ${this.age}`);
    } // методы - фукции что находится внутри обьекта

    #checkPassword(password) {
        if((password + "").trim().lenght < 8){
            console.log("Пароль меньше 8 и изменен на asfdsf152");
            return "asfdsf152";
        } else {
            return password;
        }
    }

    get showPassword(){
        console.log(`Users password: ${this.#password}`);
    }

    get changePassword(newPassword){
        this.#password = newPassword;
        console.log("Users password updated!");
    }

    static showStaticField(){
        console.log(this.retirementAge);
        
    }
}

let human = new Person("jesica", 21, "awkl54")
console.log(human);
console.log(human.name);
// console.log(human.#password); // потому что это приватное поле

human.showPassword;
human.changePassword = "NewPassword132";
human.showPassword;

Person.retirementAge = 60;
console.log(Person.retirementAge);
Person.showStaticField();

// создайте новый класс student у данного класса (username, age, group, totaGrade = 52) и все принимаются через constructor. Должно быть 2 метода первый метод выводит информацию про студента его имя возраст группа и статус отценок, в статусе показывается (если больше 75 = отлично, если менше 75 и большн 45 = хорошо и если меньше 45 то выводится плохо).

class Student{
    username
    age
    group
    totalGrade

    constructor(username, age, group, totalGrade){
        this.username = username
        this.age = age
        this.group = group
        this.totalGrade = this.#checkGrade(totalGrade);
    }

    #checkGrade(grade){
        if(grade >= 75){
            return 'Отлично';
        } else if(grade < 75 && grade > 45){
            return 'Хорошо';
        } else {
            return 'Плохо';
        }
    }

    infoStudent(){
        console.log(`Students name: ${this.username} age: ${this.age} group: ${this.group}, status grade: ${this.totalGrade}`);
    }
}

let berdibek = new Student('Berdibek', 19, '43-1f', 20)
berdibek.infoStudent();


class Worked extends Student{
    money;

    constructor(username, age, group, totalGrade, money){
        super(username, age, group, totalGrade);
        this.money = money;
    }

    infoWorked(){
        console.log(`Web developer: ${this.username} age: ${this.age} group: ${this.group}, status grade: ${this.totalGrade} money: ${this.money} сом`);
    }
}

let berdibekOlder = new Worked('Berdibek', 20, '43-1f', 80, 30000);
console.log(berdibekOlder);
berdibekOlder.infoStudent();
berdibekOlder.infoWorked();
