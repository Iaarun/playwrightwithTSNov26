/*
Abstraction: it is the mechanism of hiding the complex imlementatin details and
exposing the only essential features to  the user.

*/

class  CoffeeMachine{
    #boilingMilk(){
        console.log("Boiling Milk....")
    }
    #boilingWater(){
        console.log("Boiling water....")
    }

    #coffeeShots(){
        console.log("Adding coffee shot..")
    }

    #addingSugar(){
        console.log("Adding Sugar....")
    }

    makeEspresso(){
        this.#coffeeShots()
        this.#boilingWater()
        console.log("Espresso is ready..............")
    }

    makeLattecoffee(){
        this.#coffeeShots()
        this.#addingSugar()
        this.#boilingMilk()
        console.log("Latte is  ready.........")

    }
}

const officeCaffeteriaMachine =   new CoffeeMachine()
 officeCaffeteriaMachine.makeLattecoffee()