class student {
    constructor(name,age,grade){
        this.name = name;
        this.age = age;
        this.grade = grade;
    }
    
}
let student1 = new student("mach", 12, +2);
let student2 = new student("sachin", 13, 11);
let student3 = new student("sachin", 13, 12);
console.log(student1.name);
console.log(student2.age);
console.log(student3.grade);