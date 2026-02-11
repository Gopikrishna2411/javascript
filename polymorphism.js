class animal{
    constructor(name){
        this.name = name;
    }
    eats(){
        console.log(this.name + ' eats food');
    }
}
let animal1 = new animal('buffello');
animal1.eats();
class lion extends animal{
    eats(){
        console.log(this.name +' non vegitarian only hunts food');
    }
}
let krish =  new lion('krish');
let animal2 = new animal('dog');
krish.eats();
animal2.eats();
