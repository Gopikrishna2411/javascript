let empDetails = function(name, id ,phoneNo){
    this.name = name;
    this.id = id;
    this.phoneNo = phoneNo;
}
empDetails.prototype.getName = function(){
    return this.name;
}
empDetails.prototype.getId = function(){
    return this.id;
}
empDetails.prototype.getphoneNo = function(){
    return this.phoneNo; 
}
let emp1 = new empDetails("Krish",2324,"9177781413");
let emp2 = new empDetails("swa",2435,"9951951778");
console.log(emp1.getName());
console.log(emp2.getphoneNo());
