


function Name(name){
    if(name < 0) {
      return "Name no defined for  negative number";
    } else if (name === 0 || name === 1){
      return 1;
    } else {
      return name * Name(name-1);
    }
}

console.log(Name(8));