 //Syntax to store data in JS 

  // Declaration Variable = Data;


//Initilization 
 var a;
  let b;
  const c =10;

  //Reassignment 
 a =10; //Var will allow 
 b =20;///let also Allow
 //30; // Wont allow

 //Redeclaration  ==> Using same varaible to store different data.

 var a = "Bahrath"; //Re-declaration is possible
// let  b="saarth" ; //re-declaraion is not possible 
//  var c = "Hayath"; //Re-declaration is not possible 
 console.log(a); 
 console.log(b);
 console.log(c);

 // Scope==>scope is all about where we can use this data.
 //let and const are block scoped.
// /Var is not block-scoped.
{
    let x=100;
    const y=200;
    var z=300;
 console.log(x);
  console.log(y);
//  console.log(z);
}
//  console.log(x);
//  console.log(y);
 console.log(z);
