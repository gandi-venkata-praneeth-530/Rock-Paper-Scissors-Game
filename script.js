let userScore=0;
let compScore=0;
const userScore_span=document.getElementById("user-score");
const compScore_span=document.getElementById("comp-score");
 const scoreBoard_div=document.getElementById(".scoreboard");
 const result_p=document.querySelector(".result>p");
 const rock_div=document.getElementById("r");
 const paper_div=document.getElementById("p");
 const scissor_div=document.getElementById("s");
 function getcomputerchoice(){
    const choices=['r','p','s'];
    const random_num=Math.floor(Math.random()*3);
    return choices[random_num];
 }
 function convert(letter){
    if(letter=='r'){
        return 'Rock'
    }
    if(letter=='p'){
        return 'Paper';
    }
    return "Scissors";
 }
function win(userChoice,compChoice){
    const smalluser="user".fontsize(3).sup();
    const smallcomp="comp".fontsize(3).sup();
    const userChoice_div=document.getElementById(userChoice)
    userScore++;
    userScore_span.innerHTML=userScore;
    compScore_span.innerHTML=compScore; 
    result_p.innerHTML=`${convert(userChoice)}${smalluser} beats ${convert(compChoice)}${smallcomp}. You won!"`;
    userChoice_div.classList.add('green-glow');
    setTimeout(()=> userChoice_div.classList.remove('green-glow'),300)
}
function lost(userChoice,compChoice){
    compScore++;
    userScore_span.innerHTML=userScore;
    compScore_span.innerHTML=compScore; 
    const userChoice_div=document.getElementById(userChoice)
    const smalluser="user".fontsize(3).sup();
    const smallcomp="comp".fontsize(3).sup();
    result_p.innerHTML=`${convert(userChoice)}${smalluser} loses to ${convert(compChoice)}${smallcomp}. You lost!`;
    userChoice_div.classList.add('red-glow');
    setTimeout(()=>userChoice_div.classList.remove('red-glow'),300)
}
function draw(userChoice,compChoice){
    const smalluser="user".fontsize(3).sup();
    const smallcomp="comp".fontsize(3).sup();
    const userChoice_div=document.getElementById(userChoice)
    result_p.innerHTML=`${convert(userChoice)}${smalluser} equals ${convert(compChoice)}${smallcomp}. It's a draw.!"`;
    userChoice_div.classList.add('grey-glow');
    setTimeout( ()=> userChoice_div.classList.remove('grey-glow'),300)
}
 function game(userChoice){
    const compChoice=getcomputerchoice();
    switch (userChoice+compChoice){
        case "rs":
        case "pr":
        case "sp":
            win(userChoice,compChoice);
            break;
        case "rp":
        case "ps":
        case "sr":
            lost(userChoice,compChoice);
            break;
        case "rr":
        case "pp":
        case "ss":
            draw(userChoice,compChoice);
            break;
    }
 }
 function main(){
 rock_div.addEventListener('click',()=>game("r"));
paper_div.addEventListener('click',()=>game("p"));
 scissor_div.addEventListener('click',()=>game("s"));
}
main();
