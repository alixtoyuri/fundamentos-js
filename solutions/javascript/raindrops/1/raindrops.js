//
// This is only a SKELETON file for the 'Raindrops' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const convert = (num) => {
  let resultado = "";
  
  if(num % 3 === 0){
    resultado += "Pling";
  }
  if(num % 5 === 0){
    resultado += "Plang";
  }
  if(num % 7 === 0){
    resultado += "Plong";
  }
  if(resultado === ""){
    return String(num);
  }
  return resultado;
};
