class employee {
    setempDetails(name, id ,phoneNo){
        this.name = name;
        this.id = id;
        this.phoneNo = phoneNo;
    } 
    get employeename()
    {
        return this.name;
    }
    get employeeid()
    {
        return this.id
    }
    get employeephoneNo(){
        return this.phoneNo;
    }
}
let emp1 = new employee;
emp1.setempDetails("Krish",2324,"9177781413");
// console.log(emp1.employeename);
// console.log(emp1.employeephoneNo);
let emp2 = new employee;
emp2.setempDetails("swa",2435,"9951951778");
console.log(emp2.employeename);
console.log(emp1.employeename);
console.log(emp2.employeephoneNo);
