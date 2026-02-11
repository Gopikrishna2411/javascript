function Employee(name, salary, age){
    this.name = name;
    this.age = age;
    this.salary = salary;

    let monthlybouns = salary * 0.1;

   let caluclateFinalsalary = function(){
    let finalSalary = salary + monthlybouns;
    console.log(`Final Salary of ${name} is: ${finalSalary}`);
   }

    this.getDetails = function(){
        console.log(`Name: ${this.name}, Age: ${this.age},`);
        caluclateFinalsalary();
    }

}
let emp1 = new Employee("Krish", 50000, 30);
emp1.getDetails();

