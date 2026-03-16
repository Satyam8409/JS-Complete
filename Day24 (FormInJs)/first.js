/*event deligation uses
    -event deligation ke wajh se sab child pe eventListener lagane ka need nhi hai sirf parent pe layege 
    to event bubbling se pata cha jayega konse child se event trigger hua hai
*/


/*//diff diff form event type //pura form event smjh liye
const form = document.querySelector('form');

form.addEventListener('change', (event)=>{   //jb i/p ko fiil krke usse nikalege tb jo value hoga usme o direct utha lega
        console.log(event.target.value);
})

form.addEventListener('input', (event)=>{      //ek ek value jo i/p field me denge usko utha lega   
    console.log(event.target.value, event.target);
})
//jo value i/p field me rakha hai, usse i/p pe jate o print hoga 
form.addEventListener('focusin', (event)=>{
    console.log(event.target);
    console.log(event.target.value);
})
//same as change
form.addEventListener('focusout', (event)=>{
    console.log(event.target.value);
})
//i/p field fill krne ke baad jaise hi uspe click krege tb jo usme val hoga usko utha lega
form.addEventListener('click', (evt)=>{
    console.log(evt.target.value);
})
//i/p field fill krne ke baad jaise hi uspe double click krege tb jo usme val hoga usko utha lega
form.addEventListener('dblclick', (event)=>{
    console.log(event.target.value);
    // console.log("double click")
})
//form ko submit kr dega
form.addEventListener('submit', (evt)=>{
    console.log('form submitted');
    console.log(evt.target);//pura form pe iska effect hota hai(val submit krega sara field ka) isliye iska target pura form hota hai   
})
form.addEventListener('reset', (event)=>{
    console.log(event.target.value); //undefine
    console.log(event.target);       //pura form pe iska effect hota hai(val clear krega sara field ka) isliye iska target pura form hota hai  
    console.log("form Reset");
})

*/


//understanding form event through project:fetch submitted data from form 
/*//but ky hum jitna field rhega utna baar access krege- not a feasible way to do so
let form=document.querySelector('form');
form.addEventListener('submit',(evt)=>{
    evt.preventDefault();

    //but ky hum jitna field rhega utna baar access krege- not a feasible way to do so
    let name=document.getElementById('first')
    console.log(name.value);
    let lastName=document.getElementById('second')
    console.log(lastName.value);
    let age=document.getElementById('third')
    console.log(age.value);

    let div=document.getElementById('result')
    div.innerText=`${name.value} ${lastName.value} is a bodmas boy his age is just ${age.value}`
})
*/    


//efficient way
let form=document.querySelector('form');
form.addEventListener('submit',(evt)=>{
    evt.preventDefault();

    //ye ek fn hai (actual me API hai ) js ka jisme sara form ka submitted data aata hai
    let data=new FormData(form);
    console.log(data)

    console.log(Array.from(data.keys()));
    // let arr=Array.from(data.values());
    console.log(Array.from(data.entries()));//convert to array format
    let arr=Array.from(data.entries())
    for(let [key,val] of arr){
        console.log(key,val);
        let div=document.getElementById('result');
        div.innerText=`${key} : ${val}`;
    }
    /*
    let dataArr=Array.from(data.entries());
    for(let val of dataArr){
        console.log(val);
    }
    */

})


/**
 
    const data = new FormData(form);
    
    for(let [key,value] of data.entries())
        console.log(key, value);

    // console.log(Array.from(data.keys()));
    // console.log(Array.from(data.values()));

    // keys values
 */