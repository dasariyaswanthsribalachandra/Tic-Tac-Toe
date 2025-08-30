let turn = null, gameOver = false;

// choose player
document.getElementById("Player1").onclick = function(){
    turn="X"; resetActive(); this.classList.add("active");
    document.getElementById("msg").innerText="Player 1 (X) starts!";
};
document.getElementById("Player2").onclick = function(){
    turn="O"; resetActive(); this.classList.add("active");
    document.getElementById("msg").innerText="Player 2 (O) starts!";
};

// cells click
document.querySelectorAll(".grid div").forEach(cell=>{
    cell.onclick=function(){
        if(!turn || gameOver || this.innerText) return;
        this.innerText = turn;
        checkWin();
        if(!gameOver){
            turn = (turn==="X")?"O":"X";
            document.getElementById("msg").innerText="Turn: "+turn;
        }
    };
});

// restart button
document.getElementById("restart").onclick=function(){
    document.querySelectorAll(".grid div").forEach(c=>c.innerText="");
    gameOver=false; turn=null;
    resetActive();
    document.getElementById("msg").innerText="Choose who starts!";
};

// check winner or draw
function checkWin(){
    let b = [];
    for(let i=1;i<=9;i++) b[i]=document.getElementById(i).innerText;

    // winning combos
    if((b[1]&&b[1]==b[2]&&b[2]==b[3])||
       (b[4]&&b[4]==b[5]&&b[5]==b[6])||
       (b[7]&&b[7]==b[8]&&b[8]==b[9])||
       (b[1]&&b[1]==b[4]&&b[4]==b[7])||
       (b[2]&&b[2]==b[5]&&b[5]==b[8])||
       (b[3]&&b[3]==b[6]&&b[6]==b[9])||
       (b[1]&&b[1]==b[5]&&b[5]==b[9])||
       (b[3]&&b[3]==b[5]&&b[5]==b[7])){
        document.getElementById("msg").innerText= turn+" Wins!";
        gameOver=true;
        return;
    }

    // draw check
    if([...document.querySelectorAll(".grid div")].every(c=>c.innerText!=="")){
        document.getElementById("msg").innerText="It's a Draw!";
        gameOver=true;
    }
}

function resetActive(){
    document.getElementById("Player1").classList.remove("active");
    document.getElementById("Player2").classList.remove("active");
}
