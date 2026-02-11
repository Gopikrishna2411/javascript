class vehicle{
    setName(name){
        this.name = name;
    }
    setModel(model){
        this.model = model;
    }
    startEngine(){
        console.log('engine started for '+this.name +' model '+this.model);
    }
    stopEngine(){
        console.log('engine stopped for '+this.name +' model '+this.model);
    }
}
//Child class car inheriting from parent class vehicle
class AUDI extends vehicle{
    topSpeed(){
        console.log('top speed of '+this.name +' model '+this.model+' is 250 km/h');
    }
}
let mycar = new AUDI;
mycar.setName('Audi A4');
mycar.setModel('2026');
mycar.startEngine();
mycar.stopEngine();
mycar.topSpeed();
