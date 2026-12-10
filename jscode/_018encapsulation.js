/*
encapsulation: its principle which bundles data and methods together and  work on the data as a single unit 
data must be private
getter and setter functions
*/

class Car{
    brand;
    color;
#fuellevel=0;
#maxFuelCapacity=50
#isEngineOn = false;
#currentSpeed=0

constructor(brand, color){
    this.brand = brand
    this.color = color
}

fuelrefill(liters){
    if(liters<=0){
        console.log("Fuel quantity should be in positive")
    }
    this.#fuellevel =Math.min(this.#fuellevel+liters, this.#maxFuelCapacity)

}

startEngine(){
    if(this.#fuellevel<=0){
        console.log("Cannot start in empty tank")
    }
    this.#isEngineOn= true
}

accelerate(increaseBy){
    if(!this.#isEngineOn){
        console.log("Start engine first")
    }

    this.#currentSpeed += increaseBy
    
}

 getSpeed(){
    return this.#currentSpeed
 }

}

const mycar=  new Car("Toyota","Black")

mycar.fuelrefill(20)
mycar.startEngine()
mycar.accelerate(10)
console.log(mycar.getSpeed())