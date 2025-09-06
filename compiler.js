let compile_btn=document.getElementById("compilebtn");
let output=document.getElementById("output");
let abc;
let res=function (abc,resultId){
    let compiling=new XMLHttpRequest();
    compiling.open("GET",`https://course.codequotient.com/api/codeResult/${resultId}`);
    compiling.send();
    compiling.onreadystatechange=()=>{
        if(compiling.readyState === 4 && compiling.status === 200){
        let ans=JSON.parse(compiling.responseText);
        let ans2=JSON.parse(ans.data);
        console.log(ans2.errors);
        console.log(ans2.hasOwnProperty("langid"))  
        if (ans2.hasOwnProperty('langid')) { 
            console.log("compiler...");
            if(ans2.errors != '')
            output.innerHTML=ans2.errors;
            else
            output.innerHTML=ans2.output;
           clearInterval(abc);
           compile_btn.disable=false;
        }
        
    }                                                 
}}    

compile_btn.addEventListener("click",()=>
{ compile_btn.disable=true;
    let code=document.getElementById("textarea");
    let lang=document.getElementById("select");
    console.log(code.value,lang.value);
    if(code.value=="")
        output.innerHTML="Write your code to compile !!!";
    let result;
    let compiling=new XMLHttpRequest();
    compiling.open("POST","https://course.codequotient.com/api/executeCode");
    compiling.setRequestHeader("Content-Type","application/json");
    compiling.send(JSON.stringify({"code":code.value,"langId":lang.value}));
        compiling.onreadystatechange=()=>
        {
            if(compiling.readyState ===4 && compiling.status === 200){
            result= JSON.parse(compiling.responseText);
            console.log(result);
           abc=setInterval(()=>res(abc,result.codeId),1000);
            }
        }     
})