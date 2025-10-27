let dataBase=[];
const btn=document.querySelector(".btn");
const text=document.querySelector(".input");
// you should pass to the function splice the index not the element of the table
// if i don't pass the second argument whgich define how much element i want to remove it will go from the index that i give to the end
//which it means it literally  will remove evrthithng from the element that ti tap on the button X
// the main problem is btnX.onclick = remove(i); when i write like that the function remove will applied directly
// with the first mistake that i make literally when we enter the the first element element oif the database verything will be removed directly
//because fromindex 0 the function removed will be applied and i have th efirst mistake of not defined 
function remove(x){
    const toDoList = document.querySelector(".container");
    toDoList.innerHTML="";
    dataBase.splice(x,1);
    Load();

}
function Load(){
    const toDoList = document.querySelector(".container");
    for ( let i=0 ; i<dataBase.length ; i++){
        let y = document.createElement("div");
        let x = document.createElement("h1");
        let btnTick = document.createElement("button");
        let btnX = document.createElement("button");
        y.classList.add("test");
        x.classList.add("text");
        btnTick.classList.add("btnTick");
        btnX.classList.add("btnX");
        toDoList.append(y);
        y.append(x);
        y.append(btnTick);
        y.append(btnX);


        x.innerText=dataBase[i];
        btnTick.innerText= "+";
        btnX.innerText="X";
        btnTick.onclick= () =>{
            x.style.textDecoration= "Line-through"
        }
        btnX.onclick = () => {remove(i);} 
        //why should i wrapped inside a function who knows

    }
}


btn.addEventListener("click",()=>{
    const x =text.value ;
    if (x==""){
        alert("hey you need to enter a task");
    } else{
        const toDoList = document.querySelector(".container");
        toDoList.innerHTML="";
        console.log(x);
        dataBase.push(x);
        console.log(dataBase)
        Load();
        text.value="";

    }

})
// okay but first let me summarise hat i have learned: first i have learn how to create  an elment in the dom tree an d how to add it  preceisly in a a sub tree and how i add to a class and make visually appealing also i have learn how to use a database to  how i can fill a database from the user interface then i take this data base and re maniulare it and deliver it also i have learn actually how to use splice and how crucial is to to add the second argument and if you don't add it the whole database will be deleted i have also learn the importance of modular thinking and dividing things into functio i have also learn how to use onclcik which is prettiy similar to addeve,tlistener in someway  