//1
function hello2(name = "гість"){
    console.log("Привіт, " + name);
}

hello2("Василь");
hello2();


// //2
// function rgb(){
//     var r = Math.floor(Math.random()*256);
//     var g = Math.floor(Math.random()*256);
//     var b = Math.floor(Math.random()*256);

//     var c = "#" + r.toString(16) + g.toString(16) + b.toString(16);
//     return c;
// }

// console.log(rgb());


// //3
// function table(fcolor, scolor, contents){

//     var html = "<table border='1'>";

//     for(let i=0;i<8;i++){
//         html += "<tr>";

//         for(let j=0;j<8;j++){

//             if((i+j)%2==0)
//                 html += "<td style='background:"+fcolor+"'>"+contents+"</td>";
//             else
//                 html += "<td style='background:"+scolor+"'>"+contents+"</td>";
//         }

//         html += "</tr>";
//     }

//     html += "</table>";

//     document.getElementById("table").innerHTML = html;
// }

// table("white","gray","*");


// //4
// function repeat(str="", n=2){

//     var res="";

//     for(let i=0;i<n;i++){
//         res += str;
//     }

//     return res;
// }

// console.log(repeat("Hi ",3));


// //5
// function words(n=0){

//     if(n%10==1 && n%100!=11)
//         console.log(n+" товар");

//     else if(n%10>=2 && n%10<=4 && !(n%100>=12 && n%100<=14))
//         console.log(n+" товари");

//     else
//         console.log(n+" товарів");
// }

// words(12);
// words(22);


// //6
// function makeNumber(a,b,c){

//     return a*100 + b*10 + c;
// }

// console.log(makeNumber(1,4,9));


// //7
// function isPerfect(n){

//     let sum=0;

//     for(let i=1;i<n;i++){
//         if(n%i==0)
//             sum+=i;
//     }

//     return sum==n;
// }

// console.log(isPerfect(6));


// //8
// function perfectRange(min,max){

//     for(let i=min;i<=max;i++){
//         if(isPerfect(i))
//             console.log(i);
//     }
// }

// perfectRange(1,1000);


// //9
// function showTime(h,m=0,s=0){

//     let time = String(h).padStart(2,'0')+":"+
//                String(m).padStart(2,'0')+":"+
//                String(s).padStart(2,'0');

//     console.log(time);
// }

// showTime(12,5);
// showTime(8);


// //10
// function timeDiff(h1,m1,s1,h2,m2,s2){

//     let t1 = h1*3600 + m1*60 + s1;
//     let t2 = h2*3600 + m2*60 + s2;

//     let diff = Math.abs(t2-t1);

//     let h = Math.floor(diff/3600);
//     let m = Math.floor((diff%3600)/60);
//     let s = diff%60;

//     return String(h).padStart(2,'0')+":"+
//            String(m).padStart(2,'0')+":"+
//            String(s).padStart(2,'0');
// }

// console.log(timeDiff(10,0,0,12,30,0));