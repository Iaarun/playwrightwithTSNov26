/*
 Polymorphism: mechanism which allows different classes to define methods 
  with same name that behaves differently depending upon the object calling (method overriding)
  -method overloading - we have multiple function with  same name but with different no of parameter
  JS does not support method overloading:- 
  because js is dynamically typed and it stores functions as object properties and defining the another function 
  with same name will siplmy overwrites the first one.
  - method overriding: 
*/

class Notification{
    sendMessage(message){
          console.log(`Inform User by message: ${message}`)
    }
     sendOffer(offermessage){
       console.log(`this is offer message ${offermessage}`)
     }
}

class EmailNotification extends Notification{
     sendMessage(message){
        console.log(`Email send to the user: ${message}`)
     }
}

class WhatsAppNotification extends Notification{
    sendMessage(message){
          console.log(`Whatsapp Message: ${message}`)
    }
}

 const alert1=  new EmailNotification()
const alert2 =  new WhatsAppNotification()

//alert1.sendMessage("your login otp is 7879")
//alert2.sendMessage("Diwali offer 50% Discount")

const alerts =  [new EmailNotification(), new WhatsAppNotification(), new Notification()]
alerts.forEach(alert=> alert.sendMessage("Your login OTP is: 64925"))


//alert1.sendOffer("50%Discount")
alert2.sendOffer("50%Discount")